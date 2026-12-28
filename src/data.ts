import { Entry } from "./types";

const entries: Entry[] = [];

// return entries

export function getEntries() {
  return entries;
}

// validation

export function validateEntry(author: string, message: string): string | null {
  if (!author.trim() || !message.trim()) {
    return "You can't leave name & message fields empty!";
  }

  return null;
}

// add new goestbook entry

export function addNewEntry(
  author: string,
  message: string,
): Entry | undefined {
  const validateError = validateEntry(author, message);

  if (validateError !== null) {
    //console.log(validateError);
    return undefined;
  }

  const newEntry = {
    id: crypto.randomUUID(),
    author: author.trim(),
    message,
    date: new Date().toISOString(),
  };

  entries.push(newEntry);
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
  return "Entry was deleted";
}

//return the nunber of entries
export function getEntriesCount(entryItem: Entry[] = entries): number {
  return entryItem.length;
}
