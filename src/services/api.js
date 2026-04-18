const API_URL = 'https://crisis-backend-58557604639.asia-south1.run.app';

export async function createAlert(data) {
  const response = await fetch(`${API_URL}/api/alert`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function getAlerts() {
  const response = await fetch(`${API_URL}/api/alerts`);
  return response.json();
}

export async function resolveAlert(id) {
  const response = await fetch(`${API_URL}/api/alert/${id}/resolve`, {
    method: 'PATCH',
  });
  return response.json();
}

export async function createBloodRequest(data) {
  const response = await fetch(`${API_URL}/api/blood-request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function getBloodRequests() {
  const response = await fetch(`${API_URL}/api/blood-requests`);
  return response.json();
}