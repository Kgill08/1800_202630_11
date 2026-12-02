# DecisionLog (My Decisions)

![DecisionLog logo](images/decisionlog_logo.png)

## Overview

DecisionLog (also called **My Decisions**) is a web app that helps people organize a choice, compare their options, and come back later to reflect on how it turned out. Instead of keeping reasoning in scattered notes, chats and memory, users record each decision in one place, save it to their account, and review it once the result is known.

The app supports the user's own judgment. It never picks an option for them.

Built for **COMP 1800** (British Columbia Institute of Technology) by **Team 11, Set B**, using user-centred design and agile sprints.

**Live app:** https://decisionlog-bby11.firebaseapp.com/

## Theme Connection: Older and Wiser

Our course theme is *Older and Wiser*. DecisionLog turns older decisions into wisdom through three specific features:

1. **Outcome reflections.** On the Decision Details page, users record what actually happened, rate it (worse than, as, or better than expected), and write a lesson learned.
2. **Your Patterns summary.** The Past Decisions page shows total decisions, how many were reviewed, how many turned out better than expected, and the most common category, with a bar for each category.
3. **Searchable decision history.** Search and category filters let users find any past decision and re-read their original reasoning, expectations and options.

## Features

- Sign up, log in and log out with email and password (Firebase Authentication)
- Create a decision with a title, description, category, reasoning, initial thoughts and expected outcome
- Compare two or more options with pros and cons, choose a final option, preview, then save
- Past Decisions page with live search and category filter chips that work together
- Decision Details page showing the full record and the saved reflection
- Edit a decision (form is pre-filled; saving updates the same Firestore document)
- Delete a decision after a confirmation prompt
- Review form with outcome rating and lessons learned
- Clear feedback messages and two empty states ("No Decisions Yet" and "No Matching Decisions")
- Decisions are private: each is tied to its owner's user ID, and pages check ownership before showing, editing or deleting
- Responsive layout (see Limitations for testing status)

## Technologies Used

- **Front end:** HTML, CSS, JavaScript (ES modules)
- **Build tool:** [Vite](https://vitejs.dev/)
- **Authentication:** Firebase Authentication (email and password)
- **Database:** Cloud Firestore (collections: `users`, `decisions`)
- **Hosting:** Firebase Hosting
- **Project tools:** Git and GitHub, Trello, Discord, Visual Studio Code

## Firestore Data Model

- `users/{uid}`: `uid`, `email`, `createdAt`
- `decisions/{id}`: `userId`, `title`, `description`, `category`, `decisionReason`, `initialThoughts`, `expectedOutcome`, `options` (names), `optionDetails` (name, pros, cons), `selectedOption`, `createdAt`, and `review` (`actualOutcome`, `rating`, `lessonsLearned`, `reviewedAt`) once reflected on

CRUD in the app: **Create** (`addDoc`), **Read** (`getDocs` filtered by `userId`, `getDoc`), **Update** (`updateDoc` for edits and reflections), **Delete** (`deleteDoc`).

## Usage

### Run locally

1. Clone the repository.
2. Run `npm install` in the project root.
3. Run `npm run dev` and open the local address shown in the terminal (usually `http://localhost:5173`).

### Build and deploy

1. `npm run build` creates the `dist/` folder (all six pages are included through `vite.config.js`).
2. Install the Firebase CLI and log in: `npm install -g firebase-tools`, then `firebase login`.
3. `firebase deploy` publishes `dist/` to Firebase Hosting.
4. `firebase deploy --only firestore:rules` publishes `firestore.rules`. Check the rules in the Firebase console first, because this replaces the rules currently published there.

### Using the app

1. Sign up or log in.
2. Choose **Create Decision**, fill in the form, continue to options, add pros and cons, select a final option, preview and save.
3. Open **Past Decisions** to search or filter, then **View Details**.
4. Use **Review This Decision** to save an outcome rating and lesson learned, or **Edit** / **Delete** the decision.

## Project Structure

```
decisionlog/
├── src/
│   ├── firebase.js        # Firebase app, Auth and Firestore setup
│   ├── auth.js            # Sign up, log in, log out, user profile
│   ├── auth-guard.js      # Redirects logged-out users to login
│   ├── navigation.js      # Shows/hides nav links by login state
│   └── main.js            # Create/edit, Past Decisions, Details, review, delete
├── styles/
│   ├── style.css          # Shared base styles
│   ├── auth.css           # Login and sign-up styles
│   ├── past-decisions.css # Past Decisions and Details styles
│   └── responsive.css     # Layouts for different screen sizes
├── images/
│   └── decisionlog-logo.png
├── index.html
├── login.html
├── signup.html
├── create-decision.html
├── past-decisions.html
├── decision-details.html
├── vite.config.js         # Lists every page for the production build
├── firebase.json          # Firebase Hosting and Firestore configuration
├── firestore.rules        # Owner-only security rules
├── SPRINT-5-USABILITY-TESTING.md
├── package.json
└── README.md
```

## Contributors

- **Krish Gill:** navigation, responsive layouts, usability testing and the home page call to action.
- **Marco Al-Nuaimi:** Past Decisions and Decision Details pages.
- **Mohid Khan:** editing and deleting decisions, feedback messages, empty states and the navigation bar.

## Acknowledgments and Citations

- [Firebase documentation](https://firebase.google.com/docs) (Authentication, Cloud Firestore, Hosting, security rules)
- [Vite documentation](https://vitejs.dev/guide/) (multi-page build setup)
- [MDN Web Docs](https://developer.mozilla.org/) and [Stack Overflow](https://stackoverflow.com/) for JavaScript, DOM and CSS references
- AI tools: team members used ChatGPT to help draft and revise the project progress report and to explain technical concepts. All code was reviewed, tested and adapted by the team, who can explain it.

## Limitations

- Testing so far was done on computers. Phone layout and touch interaction have not been verified.
- No password reset or account deletion.
- Past Decisions lists newest first, with no other sorting options and no pagination.
- Reflection ratings have three levels, and each decision has one reflection that can be updated but not versioned.
- Requires an internet connection (Firebase).

## Future Work

- Test and refine the mobile layout on real phones
- Sorting options (for example by outcome or category) and pagination
- Password reset and account settings
- Reminders to review a decision after a chosen date
- Charts showing how outcomes change over time