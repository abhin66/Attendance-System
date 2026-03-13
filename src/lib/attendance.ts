export interface AttendanceRecord {
  name: string;
  date: string;
  time: string;
  status: "Present";
}

const STORAGE_KEY = "qr_attendance";

export function getRecords(): AttendanceRecord[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveRecord(record: AttendanceRecord) {
  const records = getRecords();
  records.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function hasAttendanceToday(name: string): boolean {
  const today = new Date().toISOString().split("T")[0];
  return getRecords().some((r) => r.name === name && r.date === today);
}

export function clearRecords() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getTodayCode(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `FACULTY_ATTENDANCE_${y}_${m}_${day}`;
}

export function getTodayCount(): number {
  const today = new Date().toISOString().split("T")[0];
  return getRecords().filter((r) => r.date === today).length;
}

export function getLastAttendanceTime(): string | null {
  const records = getRecords();
  if (records.length === 0) return null;
  const last = records[records.length - 1];
  return `${last.date} ${last.time}`;
}
