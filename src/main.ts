import { validateEntry, addNewEntry, loadEntries, entries } from "./data.js";
import { renderEntries, showFormError } from "./render.js";

const form = document.querySelector<HTMLFormElement>("#guestbook-form");
const nameInput = document.querySelector<HTMLInputElement>("#name");
const messageInput = document.querySelector<HTMLTextAreaElement>("#message");

if (form && nameInput && messageInput) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // clear error message
    showFormError("");

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    console.log("submit button clicked");

    //validate entry
    const validateError = validateEntry(name, message);
    if (validateError !== null) {
      showFormError(validateError);
      return;
    }

    addNewEntry(name, message);
    renderEntries();
    form.reset();
  });
}

entries.push(...loadEntries());

//render saved guestbook entries

renderEntries();
