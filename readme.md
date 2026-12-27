# Learning Activity Platform

## Project Overview
The Learning Activity Platform is a web-based application designed to help users explore learning activities, perform guided practices, and monitor their learning progress.

## Features
- User login interface
- Interactive learning activities
- Guided practice sessions
- Progress tracking
- Activity completion records
- Administrator login
- Admin management of activities and practices
- Add, edit, and delete functionality

## Technologies Used
- HTML
- CSS
- JavaScript
- LocalStorage

## Live Website
https://madhavkb0518-alt.github.io/Learning-Activity-Platform/

## GitHub Repository
https://github.com/madhavkb0518-alt/Learning-Activity-Platform

## Note
This project is developed as part of the Student Innovation Program (SIP).


## Testing and Retest Results

The Learning Activity Platform was tested to identify and fix issues affecting the main user journey and administrator functionality.

### 1. Activity Testing
- Verified that learning activities are displayed correctly.
- Tested opening and completing activities.
- Confirmed that completed activities update the user's progress.

### 2. Practice Testing
- Verified that practice activities are displayed correctly.
- Tested starting and completing practice sessions.
- Checked that practice records are saved.

### 3. Progress Tracking
- Tested progress updates after completing activities and practices.
- Refreshed the website and verified that saved progress remained available.
- Confirmed that LocalStorage maintains data in the same browser.

### 4. Administrator Access Testing
- Tested administrator login using the demonstration password.
- Verified that regular users cannot access Add, Edit, and Delete controls.
- Verified that administrators can add, edit, and delete activities and practices.
- Tested incorrect password handling.

### 5. Complete User Journey
Tested the complete workflow:

1. Open a learning activity.
2. Complete the activity.
3. Open the related practice.
4. Complete the practice.
5. Check the updated progress.

The workflow was successfully tested.

### 6. Scope and Limitations
- The application is a front-end prototype using HTML, CSS, and JavaScript.
- User data is stored using browser LocalStorage.
- Data is browser-specific and is not synchronised across devices.
- Administrator password checking is demonstration-level only and is not secure server-side authentication.
- Activities and practices are simulated educational content, not professional therapy or medical advice.

### 7. Remaining Improvements
- Implement secure server-side administrator authentication.
- Introduce a backend database for synchronised user data.
- Perform additional testing across different devices and browsers.

## Task 5 – Prototype Fixes, Retesting and Known Issues

### 1. Issues Identified and Fixes Implemented

| Area | Issue or improvement | Fix implemented |
|---|---|---|
| Website loading | Stylesheet filename case mismatch | Corrected `Style.css` to `style.css` in `index.html`. |
| Simulated journeys | Required practices could be deleted, potentially breaking a journey | Added a reference check in `script.js` to prevent deletion of practices used by simulated journeys. |
| Prototype transparency | Users needed clear information about fictional examples | Added a visible Simulated Content notice. |
| Platform scope | Users needed clarification about the purpose of the platform | Added an Important Notice stating that the platform supports self-discovery and reflection, not therapy, diagnosis or medical advice. |

### 2. Core-Flow Retesting Results

| Test performed | Expected behaviour | Actual result |
|---|---|---|
| Open a learning activity | Activity and reflection questions should appear | Passed |
| Submit a reflection choice | Relevant reflection and outcome should appear | Passed |
| Save reflection | Reflection should be saved | Passed |
| Start suggested practice | Matching practice should open | Passed |
| Complete suggested practice | Progress should update | Passed |
| Refresh the website | Previously saved progress should remain available in the same browser | Passed |
| Complete a second learning journey | Its reflection, outcome and suggested practice should work | Passed |

### 3. Administrator Retesting Results

| Test performed | Actual result |
|---|---|
| Administrator login with demonstration password | Passed |
| Incorrect administrator password | Incorrect login handled |
| Regular-user access to administrative controls | Restricted |
| Administrator adds an activity or practice | Passed |
| Administrator edits an activity or practice | Passed |
| Administrator deletes an activity or practice | Passed |
| Delete a practice required by Exam Journey (ID 104) | Blocked with warning |
| Delete a practice required by Phone Usage Journey (ID 105) | Blocked with warning |

### 4. Small-Screen and Interface Retesting

- Tested the prototype using Chrome device mode with the iPhone 14 Pro viewport.
- Checked that journey headings, reflection text and buttons remained visible and usable.
- Checked for horizontal overflow.
- Confirmed that the website styling remained intact after correcting the stylesheet reference.

**Result:** The tested small-screen layout remained usable without horizontal overflow.

### 5. Simulated Content and Platform Scope

The prototype interface displays:
- A Simulated Content notice identifying fictional learning scenarios.
- An Important Notice explaining that the platform supports self-discovery and personal reflection.
- A clarification that the platform is not intended for therapy, diagnosis or medical advice.

### 6. Remaining Known Issues

1. Administrator authentication uses a demonstration password in frontend JavaScript and is not secure production-level authentication.
2. User progress is stored in browser LocalStorage and is not synchronised across devices.
3. Additional cross-browser and device testing is still required.
4. The platform is an academic prototype and does not replace professional support.

### 7. Conclusion

The identified stylesheet and journey-linked practice deletion issues were corrected. The relevant learning journeys, reflection saving, suggested practices, progress updates, administrator operations and small-screen layout were retested. The prototype also communicates its simulated-content and non-therapy scope through visible interface notices.