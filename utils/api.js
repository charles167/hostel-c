// ── Shared API helper ────────────────────────────────────────
// In dev: Vite proxies /api → localhost:5000 (no CORS)
// In prod: VITE_API_URL env var points to the deployed backend
const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : "/api";

function getToken() {
  return localStorage.getItem("token");
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = new Error(data.error || "Request failed");
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  get:    (path)         => request(path),
  post:   (path, body)   => request(path, { method: "POST",   body: JSON.stringify(body) }),
  put:    (path, body)   => request(path, { method: "PUT",    body: JSON.stringify(body) }),
  patch:  (path, body)   => request(path, { method: "PATCH",  body: JSON.stringify(body) }),
  delete: (path)         => request(path, { method: "DELETE" }),
};

// ── Normalise DB snake_case → camelCase for complaints ───────
export function normalizeComplaint(c) {
  return {
    id:            c.id,
    studentId:     c.student_id   ?? c.studentId,
    studentName:   c.student_name ?? c.studentName ?? "",
    matric:        c.matric       ?? "",
    hostel:        c.hostel,
    room:          c.room,
    facilityId:    c.facility_id ?? c.facilityId ?? null,
    facilityName:  c.facility_name ?? c.facilityName ?? "",
    facilityStatus:c.facility_status ?? c.facilityStatus ?? "",
    roomId:        c.room_id ?? c.roomId ?? null,
    bedId:         c.bed_id ?? c.bedId ?? null,
    bedLabel:      c.bed_label ?? c.bedLabel ?? "",
    issue:         c.issue,
    category:      c.category,
    priority:      c.priority,
    status:        c.status,
    assignedTo:    c.assigned_to  ?? c.assignedTo  ?? null,
    duplicate:     c.duplicate    ?? false,
    duplicateNote: c.duplicate_note ?? c.duplicateNote ?? "",
    aiKeywords:    c.ai_keywords  ?? [],
    createdAt:     c.created_at   ?? c.createdAt,
    updatedAt:     c.updated_at   ?? c.updatedAt,
  };
}

export function normalizeNotification(n) {
  return {
    id:      n.id,
    message: n.message,
    type:    n.type,
    read:    n.read,
    time:    n.created_at ?? n.time,
  };
}
