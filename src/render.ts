import { getEntries } from "./data.js";

const entryList = document.querySelector<HTMLUListElement>("#entry-list");

export function renderEntries(): void {
  if (!entryList) {
    return;
  }

  entryList.replaceChildren();

  getEntries().forEach((entry) => {
    //formatting the date

    const formattedDate = new Date(entry.date).toLocaleString("sv-SE");

    const entryItem = document.createElement("li");
    const entryHeader = document.createElement("h2");
    const entryDate = document.createElement("small");
    const entryMessage = document.createElement("p");

    //delete button

    const deleteEntryButton = document.createElement("button");
    deleteEntryButton.classList.add("delete-btn");
    deleteEntryButton.textContent = "Delete post";

    entryHeader.textContent = `${entry.author}`;
    entryDate.textContent = `${formattedDate}`;
    entryMessage.textContent = `${entry.message}`;

    entryList.append(entryItem);
    entryItem.append(entryHeader, entryDate, entryMessage, deleteEntryButton);
  });
}
