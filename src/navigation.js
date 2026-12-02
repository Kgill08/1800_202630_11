import { auth } from "./firebase.js";
import { onAuthStateChanged } from "firebase/auth";

// Shared navigation state for every page. Authentication and logout actions
// remain in auth.js so this module only controls link visibility and targets.
onAuthStateChanged(auth, user => {
    const isLoggedIn = Boolean(user);
    const pastDecisionsLink = document.getElementById("pastDecisionsLink");
    const createDecisionLink = document.getElementById("createDecisionLink");
    const loginLink = document.getElementById("loginLink");
    const signupLink = document.getElementById("signupLink");
    const logoutButton = document.getElementById("logoutButton");
    const accountStatus = document.getElementById("accountStatus");

    if (pastDecisionsLink) pastDecisionsLink.hidden = !isLoggedIn;
    if (createDecisionLink) {
        createDecisionLink.href = isLoggedIn ? "/create-decision.html" : "/login.html";
    }
    if (loginLink) loginLink.hidden = isLoggedIn;
    if (signupLink) signupLink.hidden = isLoggedIn;
    if (logoutButton) logoutButton.hidden = !isLoggedIn;

    if (accountStatus) {
        accountStatus.hidden = !isLoggedIn;
        accountStatus.textContent = isLoggedIn ? `Signed in as ${user.email}` : "";
    }

    // The home-page call to action follows the same authentication destination.
    const getStartedLink = document.getElementById("getStartedLink");
    if (getStartedLink) {
        getStartedLink.href = isLoggedIn ? "/create-decision.html" : "/login.html";
        getStartedLink.textContent = isLoggedIn ? "Create a Decision" : "Get Started";
    }

    // Highlight the current page without changing the link layout.
    const currentPath = window.location.pathname;
    document.querySelectorAll(".nav-links a").forEach(link => {
        const targetPath = new URL(link.href, window.location.origin).pathname;
        if (targetPath === currentPath && !link.hidden) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
});
