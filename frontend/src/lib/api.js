const API_BASE = "/api";

async function parseError(response) {
  try {
    const body = await response.json();
    return body.detail || response.statusText;
  } catch {
    return response.statusText;
  }
}

export async function analyzeResumes(files, jobDescription) {
  const formData = new FormData();
  formData.append("job_description", jobDescription);
  files.forEach((file) => formData.append("files", file));

  const response = await fetch(`${API_BASE}/resumes/analyze`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}

export async function listCandidates() {
  const response = await fetch(`${API_BASE}/candidates`);
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}

export async function getCandidate(id) {
  const response = await fetch(`${API_BASE}/candidates/${id}`);
  if (!response.ok) throw new Error(await parseError(response));
  return response.json();
}
