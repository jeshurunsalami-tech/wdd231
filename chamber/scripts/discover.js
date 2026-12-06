import { places } from "../data/places.mjs";

const placesContainer = document.querySelector("#places-container");
const visitMessage = document.querySelector("#visit-message");

places.forEach((place) => {
    const card = document.createElement("section");
    card.classList.add("place-card");

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");

    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.name;
    image.loading = "lazy";

    figure.appendChild(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.textContent = "Learn More";

    card.appendChild(title);
    card.appendChild(figure);
    card.appendChild(address);
    card.appendChild(description);
    card.appendChild(button);

    placesContainer.appendChild(card);
});

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    const daysSinceLastVisit = Math.floor(
        (currentVisit - Number(lastVisit)) / millisecondsPerDay
    );

    if (daysSinceLastVisit < 1) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else if (daysSinceLastVisit === 1) {
        visitMessage.textContent = "You last visited 1 day ago.";
    } else {
        visitMessage.textContent = `You last visited ${daysSinceLastVisit} days ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);