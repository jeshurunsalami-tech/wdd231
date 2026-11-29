const params = new URLSearchParams(window.location.search);


document.querySelector("#first-name").textContent = params.get("firstName") || "";

document.querySelector("#last-name").textContent = params.get("lastName") || "";

document.querySelector("#email").textContent = params.get("email") || "";

document.querySelector("#phone").textContent = params.get("mobilePhone") || "";

document.querySelector("#organization").textContent = params.get("organization") || "";


const timestamp = params.get("timestamp");

if (timestamp) {
    document.querySelector("#timestamp").textContent = new Date(timestamp).toLocaleString();
}