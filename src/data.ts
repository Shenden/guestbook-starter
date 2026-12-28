import { Entry } from "./types";

const entries: Entry[] = [
  {
    id: crypto.randomUUID(),
    author: "Andre",
    message: "testing adding posts",
    date: new Date().toISOString(),
  },
];

// return entries

export function getEntries() {
  return entries;
}

// add new goestbook entry

export function addNewEntry(
  author: string,
  message: string,
): Entry | undefined {
  const newEntry = {
    id: crypto.randomUUID(),
    author,
    message,
    date: new Date().toISOString(),
  };

  entries.push(newEntry);
  return newEntry;
}