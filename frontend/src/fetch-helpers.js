// Fetches all journal entries from GET /api/entries.
// Returns { data, error } — data is an array of entry objects, error is null on success.
export const fetchEntries = async () => {
  try {
    const res = await fetch("/api/entries");
    const data = await res.json();
    if (!res.ok)
      return { data: null, error: data.error || "Something went wrong" };
    return { data, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
};

// Creates a new entry via POST /api/entries.
// entryData should be an object: { title, date, mood, content }
// Returns { data, error } — data is the newly created entry object.
export const createEntry = async (entryData) => {
  try {
    const res = await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entryData),
    });
    const data = await res.json();
    if (!res.ok)
      return { data: null, error: data.error || "Something went wrong" };
    return { data, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
};

// Deletes an entry via DELETE /api/entries/:id.
// Returns { data, error } — data is the deleted entry object.
export const deleteEntry = async (id) => {
  try {
    const res = await fetch(`/api/entries/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok)
      return { data: null, error: data.error || "Something went wrong" };
    return { data, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
};
