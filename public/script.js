document.addEventListener("DOMContentLoaded", () => {

    console.log("ZEROS CYBER LAB ONLINE");

    const status = document.querySelector(".status");

    if (status) {
        status.textContent = "SYSTEM ONLINE // ZEROS V1.0";
    }

    const button = document.querySelector(".button");

    if (button) {
        button.addEventListener("click", () => {
            console.log("WELCOME TO ZEROS");
        });
    }

    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", () => {
            console.log("Navigation:", link.textContent);
        });
    });

});
