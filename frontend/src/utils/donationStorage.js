
const STORAGE_KEY = "blanket-run-donations";

export function getDonations() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not load donations:", error);
    return [];
  }
}

export function saveDonations(donations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(donations));
}
