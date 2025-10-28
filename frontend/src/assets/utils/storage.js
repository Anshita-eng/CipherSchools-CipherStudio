// utils/storage.js

export function saveProject(projectId, data) {
  localStorage.setItem(`cipherstudio_${projectId}`, JSON.stringify(data));
}

export function loadProject(projectId) {
  const data = localStorage.getItem(`cipherstudio_${projectId}`);
  return data ? JSON.parse(data) : null;
}

export function deleteProject(projectId) {
  localStorage.removeItem(`cipherstudio_${projectId}`);
}