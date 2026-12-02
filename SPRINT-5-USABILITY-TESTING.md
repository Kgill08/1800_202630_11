# Sprint 5 Usability Testing — DecisionLog

## Purpose

Evaluate whether a first-time or returning user can create a decision, find a saved decision, and record a reflection without assistance.

## Moderator task script

1. Thank the participant and explain: “We are testing the DecisionLog application, not you. There are no right or wrong answers.”
2. Ask the participant to share what they are thinking while completing each task.
3. Do not explain where controls are or lead the participant toward an answer. If they become stuck, ask: “What would you expect to happen next?”
4. Record completion, time, errors, confusing labels, and any unexpected behaviour.
5. After the tasks, ask: “What felt easiest?”, “What was confusing?”, and “What would you change?”

## Scenario 1 — Create and save a decision

**User goal:** Record a new decision and compare possible options.

**Preconditions:** Participant is signed in. The application is open on the Home page or Create Decision page.

**Task prompt:** “You need to decide how to organize your study time for an upcoming course assessment. Create a decision called ‘Choose a study schedule’. Choose the School category, explain the situation, enter your initial thoughts and expected outcome, add at least two options with pros and cons, select one final option, preview it, and save it.”

**Expected result:** The application accepts the completed form, saves the decision to the participant’s account, and displays a clear success message. The saved decision can be found on Past Decisions.

**Observe:** Can the participant find Create Decision? Are required fields understandable? Can they add and compare options? Is the final save action clear?

## Scenario 2 — Find a past decision using search and category filtering

**User goal:** Locate a saved decision without browsing every record.

**Preconditions:** Participant is signed in and at least one saved decision exists in the School category, including the decision created in Scenario 1.

**Task prompt:** “Open Past Decisions. Use the category filter to show School decisions, then search for ‘study schedule’. Open the matching decision.”

**Expected result:** The list shows only records matching both the selected category and search term. The participant can open the correct Decision Details page and confirm its title, category, options, and final choice.

**Observe:** Can the participant find the search and category controls? Do the controls communicate their active state? Is the correct record easy to identify?

## Scenario 3 — Review a decision and save a reflection

**User goal:** Compare the actual result with the expected result and record a lesson.

**Preconditions:** Participant is signed in and has opened a saved decision that has not yet been reviewed.

**Task prompt:** “On the decision details page, record what actually happened, choose the outcome rating that best matches the result, write one lesson you learned, and save your reflection.”

**Expected result:** The reflection is saved to the correct decision. The details page displays the saved outcome, rating, and lesson. Returning to Past Decisions shows the decision as reviewed and updates the relevant summary where applicable.

**Observe:** Are the reflection fields clear? Does the rating language make sense? Is the save confirmation noticeable? Can the participant tell that the reflection was saved?

## Walkthrough and bug log

Run all three scenarios with each participant and record results below. Log each reproducible defect in the team Trello board with the page, screen size, steps to reproduce, expected result, actual result, and severity.

| Scenario | Completed? | Time | Issues / observations | Trello bug card |
|---|---|---|---|---|
| 1 — Create a decision |  |  |  |  |
| 2 — Find a past decision |  |  |  |  |
| 3 — Review a decision |  |  |  |  |

## Responsive screen-size checks

Repeat the key navigation and form steps at approximately 1440px desktop, 768px tablet, 390px mobile, and 320px narrow mobile widths. Check that the page has no horizontal scrolling, controls remain visible, text wraps, and buttons do not cover or overlap other content.

## Completion notes

- Do not mark a scenario as passed until it has been completed in the running application with a signed-in test account.
- Firebase-backed save and authentication behaviour requires a working network connection and valid project access.
- Record actual bugs in Trello; this document is the test script and results sheet, not a substitute for the Trello bug cards.
