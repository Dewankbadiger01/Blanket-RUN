
const STORAGE_KEY = "blanket-run-shelter-requests";

export function getShelterRequests() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not load shelter requests:", error);
    return [];
  }
}

export function saveShelterRequests(requests) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}
