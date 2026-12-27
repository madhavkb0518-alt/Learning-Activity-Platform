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

## Task 5 – Fixes and Retest Record

### 1. Issues Fixed

- Corrected the stylesheet reference in `index.html` from `Style.css` to `style.css`. This resolves the filename case mismatch that could prevent CSS from loading on case-sensitive hosting systems.
- Added a Simulated Content notice explaining that the learning journeys are fictional scenarios.
- Added an Important Notice clarifying that the platform supports self-discovery and personal reflection, not therapy, diagnosis or medical advice.
- Prevented deletion of practices that are required by simulated learning journeys. The deletion handler now checks whether a practice is referenced by a journey before allowing deletion.

### 2. Retesting Results

| Feature | Retest Result |
|---|---|
| Website styling after stylesheet correction | Passed |
| Small-screen layout | Passed; checked using iPhone 14 Pro device mode |
| Journey 1 reflection and outcome | Passed |
| Journey 1 reflection saving | Passed |
| Suggested practice and progress update | Passed |
| Journey 2 reflection and outcome | Passed |
| Admin login and activity/practice management | Passed |
| Simulated-content and scope notices | Visible |
| Deletion protection for Exam Journey practice (ID 104) | Passed; deletion blocked with warning |
| Deletion protection for Phone Usage Journey practice (ID 105) | Passed; deletion blocked with warning |
| Exam Journey suggested practice after selection | Passed |
| Phone Usage Journey suggested practice after selection | Passed |

### 3. Remaining Known Issues and Limitations

- Admin access uses a demonstration password in frontend JavaScript. It is not secure authentication for a production system.
- Activity and progress data use browser local storage and are not synchronised across different devices.
- The platform is an academic prototype and is not intended to replace professional support or medical advice.

### 4. Conclusion

The main learning journeys, reflection flow, practice flow, progress updates and administrative functions were checked. The identified stylesheet issue was corrected, and the relevant layout and functionality checks were repeated. The prototype also clearly communicates its simulated-content and non-therapy scope.