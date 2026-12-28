import { Entry } from "./types";

const entries: Entry[] = [
  {
    id: crypto.randomUUID(),
    author: "Andre",
    message: "testing adding posts",
    date: new Date().toISOString(),
  },

    {
    id: crypto.randomUUID(),
    author: "Shenden",
    message: "Hi, hello world!",
    date: new Date().toISOString(),
  },
      {
    id: crypto.randomUUID(),
    author: "RZA",
    message: "Hi, IO am wu tang clan!",
    date: new Date().toISOString(),
  },

      {
    id: crypto.randomUUID(),
    author: "Nas",
    message: "If I ruled the world!",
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

export function deleteEntry(id: string) : string {
const index = entries.findIndex((entry) => entry.id === id);

//If no entry
if (index === -1) {
   return "sorry, nothing was found."
}

//if entry
entries.splice(index, 1);
return "Entry was deleted";

}

//return the nunber of entries
export function getEntriesCount(entryItem: Entry[] = entries): number {
return entryItem.length;
}