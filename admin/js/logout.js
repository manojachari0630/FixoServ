import { logoutUser } from "../../firebase/auth.js";

document.addEventListener("click", async (e) => {

    const button = e.target.closest("#logoutBtn, #sidebarLogout");

    if (!button) return;

    e.preventDefault();
    e.stopPropagation();

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    try {

        await logoutUser();

        window.location.href = "../../login.html";

    } catch (error) {

        console.error("Logout failed:", error);
        alert("Logout failed.");

    }

});