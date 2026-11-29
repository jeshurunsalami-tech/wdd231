const timestamp = document.querySelector("#timestamp");
timestamp.value = new Date().toISOString();


const membershipLinks = document.querySelectorAll(".membership-card a");

membershipLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const dialog = document.querySelector(link.getAttribute("href"));
        dialog.showModal();
    });
});


const closeButtons = document.querySelectorAll(".close-modal");

closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        dialog.close();
    });
});