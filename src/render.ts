import {
  getEntries,
  deleteEntry,
  getEntriesCount,
  saveEntries,
} from "./data.js";

export function renderEntries(): void {
  const entryListElement =
    document.querySelector<HTMLUListElement>("#entry-list");
  const emptyStateElement = document.querySelector<HTMLElement>("#empty-state");
  const entryCountElement = document.querySelector<HTMLElement>("#entry-count");

  if (!entryListElement) {
    return;
  }

  entryListElement.replaceChildren();

  //handle entry count
  const entriesCount = getEntriesCount();

  if (entryCountElement) {
    entryCountElement.textContent = String(entriesCount);
  }

  //handle empty state depending on entries array count
  //if entriesCount is bigger than 0, keep emptyStateElement hidden

  if (emptyStateElement) {
    emptyStateElement.hidden = entriesCount > 0;
  }

  // Looping out entries
  getEntries().forEach((entry) => {
    //formatting the date
    const formattedDate = new Date(entry.date).toLocaleString("sv-SE");

    const entryItem = document.createElement("li");
    const entryHeader = document.createElement("h2");
    const entryDate = document.createElement("small");
    const entryMessage = document.createElement("p");

    //delete button

    const deleteEntryButton = document.createElement("button");
    deleteEntryButton.classList.add("delete-btn", "button");
    deleteEntryButton.textContent = "Delete message";

    deleteEntryButton.addEventListener("click", () => {
      deleteEntry(entry.id);
      renderEntries();
    });

    entryHeader.textContent = `${entry.author}`;
    entryDate.textContent = `Posted: ${formattedDate}`;
    entryMessage.textContent = `${entry.message}`;

    entryListElement.append(entryItem);
    entryItem.append(entryHeader, entryDate, entryMessage, deleteEntryButton);
  });
}

// Show form errors
export function showFormError(message: string): void {
  const errorElement = document.querySelector<HTMLFormElement>("#form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}
