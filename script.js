// ==========================================
// LEARNING ACTIVITY PLATFORM
// Activity and Practice Data Management
// ==========================================


// GET HTML ELEMENTS

const demoForm = document.getElementById("demoForm");
const nickname = document.getElementById("nickname");
const profile = document.getElementById("profile");
const profileName = document.getElementById("profileName");
const signOut = document.getElementById("signOut");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminPassword = document.getElementById("adminPassword");
const adminLoginMessage = document.getElementById("adminLoginMessage");
const adminPanel = document.getElementById("adminPanel");
let isAdmin = false;
document.getElementById("showActivityForm").hidden = true;
document.getElementById("showPracticeForm").hidden = true;

const activityForm = document.getElementById("activityForm");
const activityEditor = document.getElementById("activityEditor");
const activityList = document.getElementById("activityList");

const practiceForm = document.getElementById("practiceForm");
const practiceEditor = document.getElementById("practiceEditor");
const practiceList = document.getElementById("practiceList");

const activityPractice = document.getElementById("activityPractice");


// ==========================================
// INITIAL SAMPLE DATA
// ==========================================

const defaultActivities = [
    {
        id: 1,
        title: "Water Quality Experiment",
        type: "simulation",
        description: "Explore how different conditions affect water quality.",
        instructions: "Study the given situation and observe the changes.",
        content: "Simulation: Imagine a water sample with increasing pollution. Observe how water quality changes and explain the possible effects.",
        reflectionQuestions: [
            "What changes did you observe?",
            "What could be done to improve water quality?"
        ],
        outcomeTags: ["observation", "problem-solving"],
        practiceId: 101,
        completed: false
    }
];

const defaultPractices = [
    {
        id: 101,
        title: "Water Quality Observation",
        description: "A practice exercise related to the water quality simulation.",
        instructions: "Write three observations about water pollution. Suggest two ways to reduce it.",
        tags: ["observation", "problem-solving"]
    }
];


// ==========================================
// LOAD DATA FROM LOCAL STORAGE
// ==========================================

function loadData(key, defaultData) {
    try {
        const savedData = localStorage.getItem(key);

        if (savedData) {
            const parsedData = JSON.parse(savedData);

            if (Array.isArray(parsedData)) {
                return parsedData;
            }
        }
    } catch (error) {
        console.error("Unable to load saved data:", error);
    }

    return defaultData;
}

let activities = loadData("learningActivities", defaultActivities);
let practices = loadData("learningPractices", defaultPractices);

let editingActivityId = null;
let editingPracticeId = null;

let practiceLogs = loadData("practiceLogs", []);

let journeyLogs = loadData("journeyLogs", []);
let currentJourney = null;
let currentJourneyChoice = null;
let currentJourneyResult = null;



// SAVE DATA
function saveData() {
    localStorage.setItem("learningActivities", JSON.stringify(activities));
    localStorage.setItem("learningPractices", JSON.stringify(practices));
}

// ==========================================
// SIP SAMPLE ACTIVITIES AND PRACTICES
// ==========================================

if (localStorage.getItem("sipSampleContentAdded") !== "yes") {

    const sampleActivities = [

        {
            id: 201,
            title: "The 30-Minute Focus Challenge",
            type: "game",
            description: "A challenge to improve focus and manage study time.",
            instructions: "Choose how you would spend your next 30 minutes.",
            content: "Scenario: You have an assignment due tomorrow and several topics to study. Choose one: A) Start with the most important topic. B) Check social media first. C) Switch between multiple tasks.",
            reflectionQuestions: [
                "Why did you choose this option?",
                "How might your choice affect your productivity?"
            ],
            outcomeTags: ["decision-making", "time-management", "focus"],
            practiceId: 102,
            completed: false
        },

        {
            id: 202,
            title: "The Exam Preparation Scenario",
            type: "story",
            description: "Explore how a college student can respond to exam anxiety and academic pressure.",

instructions: "Read the situation, consider the possible choices and reflect on your decision.",

content: "Scenario: A student has an upcoming examination and feels anxious about completing the syllabus. Choose a response: A) Divide the syllabus into smaller, manageable study sessions. B) Avoid thinking about the examination. C) Try to study everything at the last minute.",

reflectionQuestions: [
    "Why did you choose this response?",
    "What other approach could help the student manage the situation?"
],
            outcomeTags: ["self-awareness", "decision-making", "planning"],
            practiceId: 103,
            completed: false
        },

        {
            id: 203,
            title: "Understanding Your Phone Usage",
            type: "simulation",
            description: "Explore how phone usage can affect daily study habits.",
            instructions: "Examine the simulated daily phone usage and identify possible improvements.",
            content: "Simulation: Imagine spending 4 hours daily on social media. Consider what might happen if 30 minutes were redirected towards studying, reading or other activities.",
            reflectionQuestions: [
                "How could reducing unnecessary screen time affect your routine?",
                "What small change would you like to try?"
            ],
            outcomeTags: ["habit-tracking", "self-awareness", "time-management"],
            practiceId: 103,
            completed: false
        },

        {
            id: 204,
            title: "Everyday Decision Quiz",
            type: "quiz",
            description: "Test your understanding of effective everyday decision-making.",
            instructions: "Read the question and select the most suitable response.",
            content: "Question: You have an important task to finish but keep getting distracted by notifications. What is a practical first step? A) Keep checking every notification. B) Silence unnecessary notifications temporarily. C) Stop doing the task.",
            reflectionQuestions: [
                "Why is your selected option useful?",
                "What other strategies could help you stay focused?"
            ],
            outcomeTags: ["problem-solving", "focus", "decision-making"],
            practiceId: 102,
            completed: false
        }

    ];

   
const samplePractices = [

    {
        id: 102,
        title: "Optional Breathing and Reflection Exercise",
        description: "A short, optional activity to pause, practise comfortable breathing and reflect on your thoughts.",
        instructions: "START: Sit comfortably in a quiet place. Take a few gentle, comfortable breaths for one minute. FINISH: Notice how you feel and write down one thing you would like to focus on. FOLLOW-UP: What did you notice during this pause? You may skip or stop at any time.",
        tags: ["focus", "self-awareness", "decision-making"]
    },

    {
        id: 103,
        title: "Daily Journalling and Habit Tracker",
        description: "An optional activity to understand daily habits through journalling and simple habit tracking.",
        instructions: "START: Write down one goal for today. STEP 1: Note your study time or phone usage. STEP 2: Reflect on one thing that went well and one possible distraction. FINISH: Choose one small change to try tomorrow. FOLLOW-UP: What habit would you like to improve? You may skip or stop at any time.",
        tags: ["habit-tracking", "time-management", "self-awareness"]
    }

];

    sampleActivities.forEach(activity => {
        if (!activities.some(item => item.id === activity.id)) {
            activities.push(activity);
        }
    });

    samplePractices.forEach(practice => {
        if (!practices.some(item => item.id === practice.id)) {
            practices.push(practice);
        }
    });

    saveData();

    localStorage.setItem("sipSampleContentAdded", "yes");
}

// ==========================================
// ADDITIONAL JOURNEY PRACTICES
// ==========================================

const extraJourneyPractices = [

    {
        id: 104,
        title: "Exam Calm and Journalling Practice",
        description: "A short optional practice to pause, recognise exam-related thoughts and plan a manageable next step.",
        instructions: "START: Sit comfortably and take a few gentle breaths. STEP 1: Write down what is making you worried about the examination. STEP 2: Identify one topic you can study in a short session. STEP 3: Write one realistic goal for the next 20 minutes. FINISH: Reflect on one small action you can take now. You may skip or stop at any time.",
        tags: ["exam-anxiety", "self-awareness", "planning", "calming"]
    },

    {
        id: 105,
        title: "Phone Pause and Intention Setting",
        description: "A short practical exercise to notice phone distractions, pause and set an intention for focused activity.",
        instructions: "START: Pause and notice whether you are reaching for your phone out of habit. STEP 1: Identify what influenced your phone use, such as notifications, boredom or habit. STEP 2: Put your phone aside or silence unnecessary notifications for a short period if you choose. STEP 3: Set an intention for the next 15 minutes, such as studying one topic. FINISH: Reflect on whether the pause helped you focus. You may skip or stop at any time.",
        tags: ["phone-usage", "focus", "self-awareness", "intention-setting"]
    }

];

extraJourneyPractices.forEach(function(practice) {
    if (!practices.some(item => item.id === practice.id)) {
        practices.push(practice);
    }
});

saveData();



// ==========================================
// HELPER FUNCTIONS
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
}

function getActivityTypeName(type) {
    const types = {
        game: "Game or Challenge",
        story: "Story or Scenario",
        simulation: "Experiment or Simulation",
        quiz: "Quiz"
    };

    return types[type] || "Activity";
}

function getTags(value) {
    return value
        .split(",")
        .map(tag => tag.trim().toLowerCase())
        .filter(tag => tag !== "");
}

function getLines(value) {
    return value
        .split("\n")
        .map(line => line.trim())
        .filter(line => line !== "");
}

function getPracticeById(id) {
    return practices.find(practice => practice.id === Number(id));
}


// ==========================================
// DEMO SIGN-IN
// ==========================================

demoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nickname.value.trim();

    if (!name) {
        alert("Please enter your nickname.");
        return;
    }

    profileName.textContent = name;
    demoForm.hidden = true;
    profile.hidden = false;

    profile.scrollIntoView({ behavior: "smooth" });
});

signOut.addEventListener("click", function() {
    profile.hidden = true;
    demoForm.hidden = false;
    nickname.value = "";
});
// ADMIN LOGIN
adminLoginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (adminPassword.value === "admin123") {
        isAdmin = true;
        document.getElementById("adminLogin").hidden = true;
        adminPanel.hidden = false;
        document.getElementById("showActivityForm").hidden = false;
document.getElementById("showPracticeForm").hidden = false;
        adminLoginMessage.textContent = "";
        adminPassword.value = "";

        alert("Admin login successful!");
        renderActivities();
renderPractices();
    } else {
        adminLoginMessage.textContent = "Incorrect password. Try again.";
        adminPassword.value = "";
    }
});


// ==========================================
// ACTIVITY FORM
// ==========================================

document.getElementById("showActivityForm").addEventListener("click", function() {
    resetActivityForm();
    if (!isAdmin) return;
    activityEditor.hidden = false;
    activityEditor.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("cancelActivity").addEventListener("click", function() {
    activityEditor.hidden = true;
    resetActivityForm();
});

function resetActivityForm() {
    activityForm.reset();
    editingActivityId = null;

    document.getElementById("activityFormTitle").textContent = "Create Activity";

    document.querySelector("#activityForm button[type='submit']")
        .textContent = "Save Activity";
}


// SAVE OR UPDATE ACTIVITY
activityForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!isAdmin) return;

    const title = document.getElementById("activityTitle").value.trim();
    const type = document.getElementById("activityType").value;
    const description = document.getElementById("activityDescription").value.trim();
    const instructions = document.getElementById("activityInstructions").value.trim();
    const content = document.getElementById("activityContent").value.trim();

    const reflectionQuestions = getLines(
        document.getElementById("reflectionQuestions").value
    );

    const outcomeTags = getTags(
        document.getElementById("outcomeTags").value
    );

    const practiceId = document.getElementById("activityPractice").value;

    if (!title || !description || !instructions) {
        alert("Please complete all required activity fields.");
        return;
    }

    const activityData = {
        id: editingActivityId || Date.now(),
        title,
        type,
        description,
        instructions,
        content,
        reflectionQuestions,
        outcomeTags,
        practiceId: practiceId ? Number(practiceId) : null,
        completed: editingActivityId
            ? activities.find(a => a.id === editingActivityId).completed
            : false
    };

    if (editingActivityId) {
        const index = activities.findIndex(
            activity => activity.id === editingActivityId
        );

        activities[index] = activityData;
        alert("Activity updated successfully!");
    } else {
        activities.push(activityData);
        alert("New activity added successfully!");
    }

    saveData();
    resetActivityForm();
    activityEditor.hidden = true;

    renderActivities();
    renderProgress();
});


// ==========================================
// DISPLAY ACTIVITIES
// ==========================================

function renderActivities() {
    activityList.innerHTML = "";

    if (activities.length === 0) {
        activityList.innerHTML = "<p>No activities available. Add your first activity!</p>";
        return;
    }

    activities.forEach(activity => {
        const practice = getPracticeById(activity.practiceId);

        const card = document.createElement("article");
        card.className = "item-card";

        const reflections = activity.reflectionQuestions.length
            ? `<div class="detail-block">
                <strong>Reflection Questions:</strong>
                <ul>
                    ${activity.reflectionQuestions.map(question =>
                        `<li>${escapeHTML(question)}</li>`
                    ).join("")}
                </ul>
               </div>`
            : "";

        const tags = activity.outcomeTags.length
            ? activity.outcomeTags.map(tag =>
                `<span class="tag">${escapeHTML(tag)}</span>`
            ).join("")
            : "<span>No outcome tags</span>";

        card.innerHTML = `
            <div class="card-header">
                <span class="type-label">
                    ${escapeHTML(getActivityTypeName(activity.type))}
                </span>
                <span class="status-label">
                    ${activity.completed ? "Completed" : "Not Completed"}
                </span>
            </div>

            <h3>${escapeHTML(activity.title)}</h3>

            <p>${escapeHTML(activity.description)}</p>

            <div class="detail-block">
                <strong>Instructions:</strong>
                <p>${escapeHTML(activity.instructions)}</p>
            </div>

            <div class="detail-block">
                <strong>Activity Content:</strong>
                <p>${escapeHTML(activity.content || "No additional content.")}</p>
            </div>

            ${reflections}

            <div class="detail-block">
                <strong>Outcome Tags:</strong>
                <div class="tags">${tags}</div>
            </div>

            <div class="detail-block">
                <strong>Matching Practice:</strong>
                <p>${practice
                    ? escapeHTML(practice.title)
                    : "No practice linked."}</p>
            </div>

            <div class="card-actions">
                <button data-action="complete" data-id="${activity.id}">
                    ${activity.completed ? "Mark Incomplete" : "Mark Complete"}
                </button>

                ${isAdmin ? `
    <button class="secondary-btn"
        data-action="edit" data-id="${activity.id}">
        Edit
    </button>

    <button class="danger-btn"
        data-action="delete" data-id="${activity.id}">
        Delete
    </button>
` : ""}
            </div>
        `;

        activityList.appendChild(card);
    });
}


// ==========================================
// ACTIVITY EDIT AND DELETE
// ==========================================

activityList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    if ((action === "edit-practice" || action === "delete-practice") && !isAdmin) {
    return;
}

    const activity = activities.find(item => item.id === id);

    if (!activity) return;

    if (action === "complete") {
        activity.completed = !activity.completed;
        saveData();
        renderActivities();
        renderProgress();
    }

    if (action === "edit") {
        editingActivityId = id;

        document.getElementById("activityTitle").value = activity.title;
        document.getElementById("activityType").value = activity.type;
        document.getElementById("activityDescription").value = activity.description;
        document.getElementById("activityInstructions").value = activity.instructions;
        document.getElementById("activityContent").value = activity.content;

        document.getElementById("reflectionQuestions").value =
            activity.reflectionQuestions.join("\n");

        document.getElementById("outcomeTags").value =
            activity.outcomeTags.join(", ");

        renderPracticeOptions();
        document.getElementById("activityPractice").value =
            activity.practiceId || "";

        document.getElementById("activityFormTitle").textContent = "Edit Activity";

        document.querySelector("#activityForm button[type='submit']")
            .textContent = "Update Activity";

        activityEditor.hidden = false;
        activityEditor.scrollIntoView({ behavior: "smooth" });
    }

    if (action === "delete") {
        if (confirm("Are you sure you want to delete this activity?")) {
            activities = activities.filter(item => item.id !== id);

            saveData();
renderActivities();
renderPractices();
renderProgress();
        }
    }
});


// ==========================================
// PRACTICE FORM
// ==========================================

document.getElementById("showPracticeForm").addEventListener("click", function() {
    resetPracticeForm();
    if (!isAdmin) return;
    practiceEditor.hidden = false;
    practiceEditor.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("cancelPractice").addEventListener("click", function() {
    practiceEditor.hidden = true;
    resetPracticeForm();
});

function resetPracticeForm() {
    practiceForm.reset();
    editingPracticeId = null;

    document.getElementById("practiceFormTitle").textContent = "Create Practice";

    document.querySelector("#practiceForm button[type='submit']")
        .textContent = "Save Practice";
}


// SAVE OR UPDATE PRACTICE
practiceForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!isAdmin) return;

    const title = document.getElementById("practiceTitle").value.trim();
    const description = document.getElementById("practiceDescription").value.trim();
    const instructions = document.getElementById("practiceInstructions").value.trim();

    const tags = getTags(
        document.getElementById("practiceTags").value
    );

    if (!title || !description || !instructions) {
        alert("Please complete all required practice fields.");
        return;
    }

    const practiceData = {
        id: editingPracticeId || Date.now(),
        title,
        description,
        instructions,
        tags
    };

    if (editingPracticeId) {
        const index = practices.findIndex(
            practice => practice.id === editingPracticeId
        );

        practices[index] = practiceData;
        alert("Practice updated successfully!");
    } else {
        practices.push(practiceData);
        alert("New practice added successfully!");
    }

    saveData();
    resetPracticeForm();
    practiceEditor.hidden = true;

    renderPractices();
    renderPracticeOptions();
    renderActivities();
});


// ==========================================
// DISPLAY PRACTICES
// ==========================================

function renderPractices() {
    practiceList.innerHTML = "";

    if (practices.length === 0) {
        practiceList.innerHTML = "<p>No practice exercises available.</p>";
        return;
    }

    practices.forEach(practice => {
        const matchingActivities = activities.filter(activity => {
            return Number(activity.practiceId) === Number(practice.id);
        });

        const card = document.createElement("article");
        card.className = "item-card";

        card.innerHTML = `
            <h3>${escapeHTML(practice.title)}</h3>

            <p>${escapeHTML(practice.description)}</p>

            <div class="detail-block">
                <strong>Practice Instructions:</strong>
                <p>${escapeHTML(practice.instructions)}</p>
            </div>

            <div class="detail-block">
                <strong>Related Outcome Tags:</strong>
                <div class="tags">
                    ${practice.tags.map(tag =>
                        `<span class="tag">${escapeHTML(tag)}</span>`
                    ).join("")}
                </div>
            </div>

            <div class="detail-block">
                <strong>Linked Activities:</strong>
                <p>
                    ${matchingActivities.length
                        ? matchingActivities.map(activity =>
                            escapeHTML(activity.title)
                          ).join(", ")
                        : "No activities currently linked."}
                </p>
            </div>

            <div class="card-actions">

    <button data-action="start-practice" data-id="${practice.id}">
        Start Practice
    </button>

  ${isAdmin ? `
    <button class="secondary-btn"
        data-action="edit-practice" data-id="${practice.id}">
        Edit
    </button>

    <button class="danger-btn"
        data-action="delete-practice" data-id="${practice.id}">
        Delete
    </button>
` : ""}
</div>
        `;

        practiceList.appendChild(card);
    });
}


// ==========================================
// PRACTICE EDIT AND DELETE
// ==========================================

practiceList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    if ((action === "edit" || action === "delete") && !isAdmin) {
    return;
}

    const practice = practices.find(item => item.id === id);

    if (!practice) return;
    if (action === "start-practice") {
    openPracticeSession(practice);
}

    if (action === "edit-practice") {
        editingPracticeId = id;

        document.getElementById("practiceTitle").value = practice.title;
        document.getElementById("practiceDescription").value = practice.description;
        document.getElementById("practiceInstructions").value = practice.instructions;
        document.getElementById("practiceTags").value = practice.tags.join(", ");

        document.getElementById("practiceFormTitle").textContent = "Edit Practice";

        document.querySelector("#practiceForm button[type='submit']")
            .textContent = "Update Practice";

        practiceEditor.hidden = false;
        practiceEditor.scrollIntoView({ behavior: "smooth" });
    }

    if (action === "delete-practice") {
        const linkedActivities = activities.filter(
            activity => Number(activity.practiceId) === id
        );

        if (linkedActivities.length > 0) {
            alert("This practice is linked to an activity. Unlink it before deleting.");
            return;
        }

        const usedByJourney = Object.values(journeyResults).some(journey =>
            Object.values(journey).some(result =>
                Number(result.practiceId) === id
            )
        );

        if (usedByJourney) {
            alert("This practice is required by a simulated journey and cannot be deleted.");
            return;
        }

        if (confirm("Are you sure you want to delete this practice?")) {
            practices = practices.filter(item => item.id !== id);

            saveData();
            renderPractices();
            renderPracticeOptions();
        }
    }
});


// ==========================================
// MATCHING PRACTICE OPTIONS
// ==========================================

function renderPracticeOptions() {
    const currentValue = activityPractice.value;

    activityPractice.innerHTML =
        '<option value="">No practice linked</option>';

    practices.forEach(practice => {
        const option = document.createElement("option");

        option.value = practice.id;
        option.textContent = practice.title;

        activityPractice.appendChild(option);
    });

    if (practices.some(p => String(p.id) === currentValue)) {
        activityPractice.value = currentValue;
    }
}


// ==========================================
// AUTOMATIC PRACTICE MATCHING
// ==========================================

// Suggest practices with similar outcome tags.
function findMatchingPractices(activity) {
    return practices.filter(practice => {
        return practice.tags.some(tag =>
            activity.outcomeTags.includes(tag)
        );
    });
}


// ==========================================
// PROGRESS TRACKING
// ==========================================

function renderProgress() {
    const total = activities.length;

    const completed = activities.filter(
        activity => activity.completed
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressText").textContent =
        `${completed} of ${total} activities completed`;

    document.getElementById("progressPercentage").textContent =
        `${percentage}% completed`;

    document.getElementById("progressBar").style.width =
        percentage + "%";

    const completedList = document.getElementById("completedList");

    completedList.innerHTML = "";

    const completedActivities = activities.filter(
        activity => activity.completed
    );

    if (completedActivities.length === 0) {
        completedList.innerHTML =
            "<li>No activities completed yet.</li>";
        return;
    }

    completedActivities.forEach(activity => {
        const li = document.createElement("li");
        li.textContent = activity.title;
        completedList.appendChild(li);
    });
}
// UPDATE SAVED SIP SAMPLE CONTENT

const examActivity = activities.find(activity => activity.id === 202);

if (examActivity) {
    examActivity.description = "Explore how a college student can respond to exam anxiety and academic pressure.";
    examActivity.instructions = "Read the situation, consider the possible choices and reflect on your decision.";
    examActivity.content = "Scenario: A student has an upcoming examination and feels anxious about completing the syllabus. Choose a response: A) Divide the syllabus into smaller, manageable study sessions. B) Avoid thinking about the examination. C) Try to study everything at the last minute.";
    examActivity.reflectionQuestions = [
        "Why did you choose this response?",
        "What other approach could help the student manage the situation?"
    ];
}

const breathingPractice = practices.find(practice => practice.id === 102);

if (breathingPractice) {
    breathingPractice.description = "An optional self-discovery activity to pause, practise comfortable breathing and reflect on your thoughts.";
}

const journalPractice = practices.find(practice => practice.id === 103);

if (journalPractice) {
    journalPractice.description = "An optional self-discovery activity to understand daily habits through journalling and habit tracking.";
}

saveData();

// ==========================================
// INITIALIZE APPLICATION
// ==========================================



function initializeApp() {
    renderActivities();
    renderPractices();
    renderPracticeOptions();
    renderProgress();
    renderJourneyLogs();
    renderPracticeLogs();
}


initializeApp();



 // ==========================================
 // TWO SIMULATED JOURNEYS WITH REFLECTION
 // ==========================================

const choiceButtons = document.querySelectorAll(".choice-btn");

const choiceReflection = document.getElementById("choiceReflection");
const reflectionMessage = document.getElementById("reflectionMessage");

const choiceReflectionQuestions =
    document.getElementById("choiceReflectionQuestions");

const outcomeMessage = document.getElementById("outcomeMessage");
const suggestedPractice = document.getElementById("suggestedPractice");

const startSuggestedPractice =
    document.getElementById("startSuggestedPractice");

const journeyReflectionInput =
    document.getElementById("journeyReflectionInput");

const journeyReflectionLabel =
    document.getElementById("journeyReflectionLabel");

const saveJourneyReflection =
    document.getElementById("saveJourneyReflection");

const journeySaveMessage =
    document.getElementById("journeySaveMessage");

let selectedJourneyPracticeId = null;


// ==========================================
// JOURNEY RESULTS
// ==========================================

const journeyResults = {

    exam: {

        A: {
            reflection:
                "You chose to divide the syllabus into smaller goals. This may make studying feel more manageable.",

            questions: [
                "What influenced your decision to divide the syllabus?",
                "How might smaller goals reduce exam pressure?",
                "What is one realistic study goal you could begin with?"
            ],

            outcome:
                "Planning smaller study goals may support organisation, confidence and a more manageable approach to exam preparation.",

            practiceId: 104
        },

        B: {
            reflection:
                "You chose to avoid studying because of fear of failure. This scenario encourages you to notice how worry may influence decisions.",

            questions: [
                "What thoughts or feelings influenced your choice?",
                "What might happen if studying is postponed?",
                "What small step could make starting easier?"
            ],

            outcome:
                "Recognising avoidance may help the student identify worries and consider a calmer, manageable first step.",

            practiceId: 104
        },

        C: {
            reflection:
                "You chose to study everything at the last minute. Consider how time pressure may affect concentration and preparation.",

            questions: [
                "Why did you choose last-minute studying?",
                "How could this approach affect your concentration?",
                "What could you plan differently next time?"
            ],

            outcome:
                "Reflecting on last-minute studying may encourage realistic planning and smaller study sessions.",

            practiceId: 104
        }

    },

    phone: {

        A: {
            reflection:
                "You chose to continue checking notifications. Consider what makes the phone attractive during a study session.",

            questions: [
                "What influenced your decision to keep checking your phone?",
                "Was it habit, boredom, notifications or something else?",
                "How might phone checking affect your concentration?"
            ],

            outcome:
                "Recognising distractions may help the student understand phone-use habits and consider a practical change.",

            practiceId: 105
        },

        B: {
            reflection:
                "You chose to put your phone aside for a short focused session. This may help reduce interruptions.",

            questions: [
                "What influenced your decision to put your phone aside?",
                "What could help you maintain focus?",
                "How could you use this approach in your daily routine?"
            ],

            outcome:
                "A short focused session may help build awareness of distractions and support intentional phone use.",

            practiceId: 105
        },

        C: {
            reflection:
                "You chose to pause and set an intention. This gives you a chance to notice habits and decide how you want to use your time.",

            questions: [
                "What influenced your phone use before taking the pause?",
                "What intention would you like to set for the next 15 minutes?",
                "How could a short pause help you make a deliberate choice?"
            ],

            outcome:
                "Pausing and setting an intention may support self-awareness, deliberate phone use and improved focus.",

            practiceId: 105
        }

    }

};


// ==========================================
// HANDLE JOURNEY CHOICE
// ==========================================

choiceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const journey = this.dataset.journey;
        const choice = this.dataset.choice;

        const result = journeyResults[journey]?.[choice];

        if (!result) return;

        const practice = getPracticeById(result.practiceId);

        if (!practice) {
            alert("The matching practice could not be found.");
            return;
        }

        currentJourney = journey;
        currentJourneyChoice = choice;
        currentJourneyResult = result;

        selectedJourneyPracticeId = practice.id;

        // Show immediate reflection

        reflectionMessage.textContent = result.reflection;

        // Display reflection questions

        choiceReflectionQuestions.innerHTML = "";

        result.questions.forEach(function(question) {

            const li = document.createElement("li");
            li.textContent = question;

            choiceReflectionQuestions.appendChild(li);

        });

        // Set a journey-specific reflection prompt

        if (journey === "exam") {

            journeyReflectionLabel.textContent =
                "What thoughts or feelings influenced your exam-related choice?";

            journeyReflectionInput.placeholder =
                "Reflect on your exam anxiety, fear of failure or study plan...";

        } else {

            journeyReflectionLabel.textContent =
                "What influenced your phone-use choice?";

            journeyReflectionInput.placeholder =
                "Reflect on notifications, habit, boredom, focus or your intention...";

        }

        journeyReflectionInput.value = "";
        journeySaveMessage.textContent = "";

        // Show possible outcome

        outcomeMessage.textContent = result.outcome;

        // Show matching practice

        suggestedPractice.innerHTML = "";

        const title = document.createElement("h4");
        title.textContent = practice.title;

        const description = document.createElement("p");
        description.textContent = practice.description;

        const instructions = document.createElement("p");
        instructions.textContent = practice.instructions;

        suggestedPractice.appendChild(title);
        suggestedPractice.appendChild(description);
        suggestedPractice.appendChild(instructions);

        // Show reflection and practice

        choiceReflection.hidden = false;

        choiceReflection.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

});


// ==========================================
// SAVE JOURNEY REFLECTION AND LOG THE CHOICE
// ==========================================

saveJourneyReflection.addEventListener("click", function() {

    if (!currentJourney || !currentJourneyResult) {
        alert("Please select a simulated journey first.");
        return;
    }

    const reflection = journeyReflectionInput.value.trim();

    if (!reflection) {
        alert("Please write your reflection before saving.");
        journeyReflectionInput.focus();
        return;
    }

    const journeyName = currentJourney === "exam"
        ? "Exam Anxiety and Fear of Failure"
        : "Phone Usage and Study Distractions";

    const logEntry = {
        id: Date.now(),
        journeyName: journeyName,
        choice: currentJourneyChoice,
        reflection: reflection,
        outcome: currentJourneyResult.outcome,
        practiceId: currentJourneyResult.practiceId,
        practiceName: getPracticeById(
            currentJourneyResult.practiceId
        ).title,
        completedAt: new Date().toLocaleString()
    };

    journeyLogs.push(logEntry);

    localStorage.setItem(
        "journeyLogs",
        JSON.stringify(journeyLogs)
    );

    journeySaveMessage.textContent =
        "Your simulated journey choice and reflection have been saved.";

    renderJourneyLogs();

});


// ==========================================
// START MATCHING PRACTICE
// ==========================================

startSuggestedPractice.addEventListener("click", function() {

    const practice = getPracticeById(selectedJourneyPracticeId);

    if (!practice) {
        alert("Please select a journey first.");
        return;
    }

    openPracticeSession(practice);

});



// ==========================================
// PRACTICE SESSION CONTROLS
// ==========================================

const practiceSession = document.getElementById("practiceSession");
const sessionTitle = document.getElementById("sessionTitle");
const sessionMessage = document.getElementById("sessionMessage");
const startPractice = document.getElementById("startPractice");
const finishPractice = document.getElementById("finishPractice");
const skipPractice = document.getElementById("skipPractice");
const stopPractice = document.getElementById("stopPractice");
const sessionReflection = document.getElementById("sessionReflection");

let activePractice = null;

function openPracticeSession(practice) {
    activePractice = practice;

    sessionTitle.textContent = practice.title;
    sessionMessage.textContent = practice.description;

    startPractice.hidden = false;
    finishPractice.hidden = true;
    skipPractice.hidden = false;
    stopPractice.hidden = true;
    sessionReflection.hidden = true;

    practiceSession.hidden = false;

    practiceSession.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

startPractice.addEventListener("click", function() {
    if (!activePractice) return;

    sessionMessage.textContent =
        activePractice.instructions;

    startPractice.hidden = true;
    finishPractice.hidden = false;
    skipPractice.hidden = true;
    stopPractice.hidden = false;
});


finishPractice.addEventListener("click", function() {

    if (!activePractice) return;

    // Create a new log entry
    const logEntry = {
        id: Date.now(),
        practiceName: activePractice.title,
        completedAt: new Date().toLocaleString()
    };

    // Add the entry without removing old logs
    practiceLogs.push(logEntry);

    // Save all practice logs
    localStorage.setItem(
        "practiceLogs",
        JSON.stringify(practiceLogs)
    );

    // Show completion message
    sessionMessage.textContent =
        "Practice completed. Thank you for taking part.";

    finishPractice.hidden = true;
    stopPractice.hidden = true;
    sessionReflection.hidden = false;

    // Display updated history
    renderPracticeLogs();
});


skipPractice.addEventListener("click", function() {
    sessionMessage.textContent =
        "Practice skipped. You can try it whenever you feel ready.";

    practiceSession.hidden = true;
    activePractice = null;
});

stopPractice.addEventListener("click", function() {
    sessionMessage.textContent =
        "Practice stopped. You can return whenever you feel comfortable.";

    practiceSession.hidden = true;
    activePractice = null;
});

function renderJourneyLogs() {

    const journeyLogList =
        document.getElementById("journeyLogList");

    journeyLogList.innerHTML = "";

    if (journeyLogs.length === 0) {
        journeyLogList.innerHTML =
            "<p>No simulated journeys recorded yet.</p>";
        return;
    }

    journeyLogs.forEach(function(log) {

        const logItem = document.createElement("div");
        logItem.className = "item-card";

        logItem.innerHTML = `
            <h4>${escapeHTML(log.journeyName)}</h4>

            <p><strong>Selected Choice:</strong>
                ${escapeHTML(log.choice)}</p>

            <p><strong>Reflection:</strong>
                ${escapeHTML(log.reflection)}</p>

            <p><strong>Outcome:</strong>
                ${escapeHTML(log.outcome)}</p>

            <p><strong>Suggested Practice:</strong>
                ${escapeHTML(log.practiceName)}</p>

            <p><strong>Recorded on:</strong>
                ${escapeHTML(log.completedAt)}</p>
        `;

        journeyLogList.appendChild(logItem);

    });

}


function renderPracticeLogs() {

    const practiceLogList =
        document.getElementById("practiceLogList");

    const practiceAttemptCount =
        document.getElementById("practiceAttemptCount");

    practiceLogList.innerHTML = "";

    // Display total completed practice attempts
    practiceAttemptCount.textContent =
        practiceLogs.length + " attempts completed";

    if (practiceLogs.length === 0) {
        practiceLogList.innerHTML =
            "<p>No practice attempts logged yet.</p>";
        return;
    }

    practiceLogs.forEach(function(log, index) {

        const logItem = document.createElement("div");

        logItem.className = "item-card";

        logItem.innerHTML = `
            <h4>Practice Attempt ${index + 1}</h4>
            <p><strong>Practice:</strong>
                ${escapeHTML(log.practiceName)}
            </p>
            <p><strong>Completed on:</strong>
                ${escapeHTML(log.completedAt)}
            </p>
        `;

        practiceLogList.appendChild(logItem);
    });
}
