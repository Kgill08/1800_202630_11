import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

// DecisionLog is a multi-page app. Vite only builds index.html by default,
// so every page is listed here to make sure it is included in the hosted build.
const page = file => fileURLToPath(new URL(`./${file}`, import.meta.url));

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: page("index.html"),
                login: page("login.html"),
                signup: page("signup.html"),
                createDecision: page("create-decision.html"),
                pastDecisions: page("past-decisions.html"),
                decisionDetails: page("decision-details.html")
            }
        }
    }
});
