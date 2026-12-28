import { getEntries, deleteEntry, getEntriesCount } from "./data.js"; 



export function renderEntries(): void {

    const entryListElement = document.querySelector<HTMLUListElement>("#entry-list");
      const emptyStateElement = document.querySelector<HTMLElement>("#empty-state");
    const entryCountElement = document.querySelector<HTMLElement>("#entry-count");


  if (!entryListElement) {
    return;
  }

  entryListElement.replaceChildren();

  //handle entry count
   const entryCount = getEntriesCount();
    if (entryCountElement) {
        entryCountElement.textContent = String(entryCount);
    }

  //handle empty state depending on entries array count

    if(emptyStateElement) {
    emptyStateElement.hidden = entryCount > 0;
  } 
 

    // Looping out entries
  getEntries().forEach((entry) => {

    //formatting the date
    const formattedDate = new Date(entry.date).toLocaleString("sv-SE");

    const entryItem = document.createElement("li");
    const entryHeader = document.createElement("h2");
    const entryDate = document.createElement("small");
    const entryMessage = document.createElement("p");
    const entryCount = document.querySelector<HTMLElement>("#entry-count")

    //delete button

    const deleteEntryButton = document.createElement("button");
    deleteEntryButton.classList.add("delete-btn");
    deleteEntryButton.textContent = "Delete post";

    deleteEntryButton.addEventListener("click", () => {
        deleteEntry(entry.id);
         renderEntries();
    })

    entryHeader.textContent = `${entry.author}`;
    entryDate.textContent = `${formattedDate}`;
    entryMessage.textContent = `${entry.message}`;


    entryListElement.append(entryItem);
    entryItem.append(entryHeader, entryDate, entryMessage, deleteEntryButton);
  });
}
