import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { businessConfig } from "@/config/business";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AppointmentInput = { name: string; phone: string; concern: string; date: string; slot: string };
type Appointment = AppointmentInput & { id: string; timestamp: string; status: string };

const storageDirectory = path.join(process.cwd(), "data");
const storageFile = path.join(storageDirectory, "appointments.json");
const temporaryFile = path.join(storageDirectory, "appointments.json.tmp");
let writeQueue: Promise<void> = Promise.resolve();

async function readAppointments(): Promise<Appointment[]> {
  try {
    const content = await readFile(storageFile, "utf8");
    const rows: unknown = JSON.parse(content);
    if (!Array.isArray(rows)) throw new Error("Appointment store must contain a JSON array");
    return rows as Appointment[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function updateAppointments<T>(update: (rows: Appointment[]) => { rows: Appointment[]; result: T }): Promise<T> {
  const operation = writeQueue.then(async () => {
    const rows = await readAppointments();
    const { rows: updatedRows, result } = update(rows);
    await mkdir(storageDirectory, { recursive: true });
    await writeFile(temporaryFile, `${JSON.stringify(updatedRows, null, 2)}\n`, "utf8");
    await rename(temporaryFile, storageFile);
    return result;
  });
  writeQueue = operation.then(() => undefined, () => undefined);
  return operation;
}

function isValidAppointment(value: unknown): value is AppointmentInput {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  const validText = (input: unknown, max: number) => typeof input === "string" && input.trim().length > 0 && input.trim().length <= max;
  const validDate = typeof item.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date)
    && !Number.isNaN(Date.parse(`${item.date}T00:00:00Z`))
    && new Date(`${item.date}T00:00:00Z`).toISOString().slice(0, 10) === item.date
    && item.date >= new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return validText(item.name, 100)
    && typeof item.phone === "string" && /^[0-9+\s()-]{10,20}$/.test(item.phone)
    && validText(item.concern, 200) && validDate
    && businessConfig.availableSlots.some(({ label }) => label === item.slot);
}

export async function GET(request: NextRequest) {
  const adminPin = process.env.ADMIN_PIN || "4829";
  if (request.headers.get("x-admin-pin") !== adminPin) {
    return NextResponse.json({ status: "unauthorized" }, { status: 401 });
  }
  try {
    await writeQueue;
    const rows = await readAppointments();
    return NextResponse.json({ rows: rows.slice().reverse() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Appointment read failed", error);
    return NextResponse.json({ error: "Appointments are temporarily unavailable" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const adminPin = process.env.ADMIN_PIN || "4829";
  if (request.headers.get("x-admin-pin") !== adminPin) {
    return NextResponse.json({ status: "unauthorized" }, { status: 401 });
  }

  let body: { id?: unknown; status?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }
  if (typeof body.id !== "string" || !body.id || !["Pending", "Confirmed"].includes(String(body.status))) {
    return NextResponse.json({ error: "Invalid appointment status update" }, { status: 400 });
  }

  try {
    const updated = await updateAppointments((rows) => {
      const index = rows.findIndex((row) => row.id === body.id);
      if (index === -1) return { rows, result: null };
      const updatedRows = rows.slice();
      updatedRows[index] = { ...updatedRows[index], status: body.status as string };
      return { rows: updatedRows, result: updatedRows[index] };
    });
    if (!updated) return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
    return NextResponse.json({ appointment: updated }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Appointment status update failed", error);
    return NextResponse.json({ error: "Could not update appointment status" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }
  if (body && typeof body === "object" && "honeypot" in body && body.honeypot) {
    return NextResponse.json({ status: "ok" });
  }
  if (!isValidAppointment(body)) {
    return NextResponse.json({ error: "Invalid appointment details" }, { status: 400 });
  }

  try {
    const result = await updateAppointments((rows) => {
      const occupied = rows.some((row) => row.date === body.date && row.slot === body.slot && row.status.toLowerCase() !== "cancelled");
      if (occupied) return { rows, result: "taken" as const };
      const appointment: Appointment = {
        ...body,
        name: body.name.trim(),
        phone: body.phone.trim(),
        concern: body.concern.trim(),
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        status: "Pending",
      };
      return { rows: [...rows, appointment], result: "created" as const };
    });
    if (result === "taken") return NextResponse.json({ status: "taken" }, { status: 409 });
    return NextResponse.json({ status: "created" }, { status: 201 });
  } catch (error) {
    console.error("Appointment save failed", error);
    return NextResponse.json({ error: "Could not save appointment. Check server file permissions and try again." }, { status: 500 });
  }
}
