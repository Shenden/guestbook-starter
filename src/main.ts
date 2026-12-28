import { addNewEntry } from "./data.js";
import { renderEntries } from "./render.js";

const form = document.querySelector<HTMLFormElement>("#guestbook-form");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        console.log("submit button clicked");
        form.reset();
    });
}


//render guestbook entries

renderEntries();