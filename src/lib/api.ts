export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(path, { headers: { "Content-Type": "application/json" } });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`POST ${path} failed: ${res.status}`);
  return res.json();
}

export async function apiPut<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`PUT ${path} failed: ${res.status}`);
  return res.json();
}

export async function apiDelete(path: string): Promise<void> {
  const res = await fetch(path, { method: "DELETE" });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE ${path} failed: ${res.status}`);
}

// GRC Findings
import type { FindingWithRelations } from "@/types/grc";

export const getFindings = () => apiGet<FindingWithRelations[]>("/api/grc/findings");
export const getFindingById = (id: number) => apiGet<FindingWithRelations>(`/api/grc/findings/${id}`);
export const createFinding = (payload: {
  title: string;
  description: string;
  riskLevel: string;
  department: string;
  scope: string;
  regulation: string;
  targetDate: string;
}) => apiPost<FindingWithRelations>("/api/grc/findings", payload);
export const updateFinding = (id: number, body: Partial<FindingWithRelations>) => apiPut<FindingWithRelations>(`/api/grc/findings/${id}`, body);
export const deleteFinding = (id: number) => apiDelete(`/api/grc/findings/${id}`);


