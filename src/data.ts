import { showFormError } from "./render";
import { Entry } from "./types";

// LocalStorage key

const STORAGE_KEY = "Entries";

export const entries: Entry[] = [];

// return entries

export function getEntries(): Entry[] {
  return entries;
}

// validation

export function validateEntry(name: string, message: string): string | null {
  if (!name.trim() || !message.trim()) {
    return "You can't leave name & message fields empty!";
  }

  return null;
}

// add new goestbook entry

export function addNewEntry(name: string, message: string): Entry | undefined {
  const validateError = validateEntry(name, message);

  if (validateError !== null) {
    //console.log(validateError);
    return undefined;
  }

  const newEntry = {
    id: crypto.randomUUID(),
    author: name.trim(),
    message,
    date: new Date().toISOString(),
  };

  entries.push(newEntry);

  // Save pushed new entry to localstorage
  saveEntries();
  return newEntry;
}

// Delete entry
/* OBS!! Testar bara att returnera en sträng istället för console.log. Inget som jag renderar ut
 */

export function deleteEntry(id: string): string {
  const index = entries.findIndex((entry) => entry.id === id);

  //If no entry
  if (index === -1) {
    return "sorry, nothing was found.";
  }

  //if entry
  entries.splice(index, 1);
  // save to localstorage
  saveEntries();
  return "Entry was deleted";
}

//return the nunber of entries
export function getEntriesCount(entryItem: Entry[] = entries): number {
  return entryItem.length;
}

// Save entry data

export function saveEntries(): boolean {
  try {
    const json = JSON.stringify(entries);
    localStorage.setItem(STORAGE_KEY, json);
    return true;
  } catch (error) {
    console.log(`something went wrong, ${error}`);
    return false;
  }
}

// Load saved localStoragew data
export function loadEntries(): Entry[] {
  try {
    const savedEntries = localStorage.getItem(STORAGE_KEY);

    if (savedEntries === null) {
      return [];
    }
    const parsedEntries = JSON.parse(savedEntries);

    return parsedEntries;
  } catch (error) {
    console.log("could not load entries", error);
    return [];
  }
}
