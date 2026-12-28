import { addNewEntry } from "./data.js";
import { renderEntries } from "./render.js";

const form = document.querySelector<HTMLFormElement>("#guestbook-form");
const nameInput = document.querySelector<HTMLInputElement>("#name");
const messageInput = document.querySelector<HTMLTextAreaElement>("#message");

if (form && nameInput && messageInput) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    console.log("submit button clicked");

    addNewEntry(name, message);
    renderEntries();
    form.reset();
  });
}

//render guestbook entries

renderEntries();
