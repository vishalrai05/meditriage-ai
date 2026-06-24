import { api } from "@/lib/api/axios";
import type { AnalyzeSymptomsPayload, SymptomReport } from "@/lib/api/types";

export function analyzeSymptoms(payload: AnalyzeSymptomsPayload) {
  return api.post<{ report: SymptomReport }>("/symptoms/analyze", payload).then((response) => response.data);
}

export function getHistory() {
  return api.get<{ reports: SymptomReport[] }>("/symptoms/history").then((response) => response.data);
}

export function getReportById(id: string) {
  return api.get<{ report: SymptomReport }>(`/symptoms/${id}`).then((response) => response.data);
}

export function deleteReport(id: string) {
  return api.delete<{ message: string }>(`/symptoms/${id}`).then((response) => response.data);
}

export function downloadReportPdf(id: string) {
  return api.get<Blob>(`/symptoms/${id}/pdf`, { responseType: "blob" });
}

export function saveBlob(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}
