
/* =========================================================
   FITTRACK — FITNESS & WELLNESS DASHBOARD
   JavaScript ES6+
   Features:
   - Daily fitness dashboard
   - Activity management
   - LocalStorage persistence
   - Water intake tracker
   - Workout calendar
   - Weekly and monthly analytics
   - Custom fitness goals
   - Profile settings
========================================================= */


/* =========================================================
   1. DOM ELEMENTS
========================================================= */

const elements = {
    // Dashboard
    currentDate: document.getElementById("currentDate"),
    dashboardDate: document.getElementById("dashboardDate"),
    dashboardName: document.getElementById("dashboardName"),

    stepsValue: document.getElementById("stepsValue"),
    caloriesValue: document.getElementById("caloriesValue"),
    minutesValue: document.getElementById("minutesValue"),
    stepsProgress: document.getElementById("stepsProgress"),
    caloriesProgress: document.getElementById("caloriesProgress"),
    minutesProgress: document.getElementById("minutesProgress"),
    stepsPercent: document.getElementById("stepsPercent"),
    caloriesPercent: document.getElementById("caloriesPercent"),
    minutesPercent: document.getElementById("minutesPercent"),
    stepsGoalLabel: document.getElementById("stepsGoalLabel"),
    caloriesGoalLabel: document.getElementById("caloriesGoalLabel"),
    minutesGoalLabel: document.getElementById("minutesGoalLabel"),

    weeklySteps: document.getElementById("weeklySteps"),
    weeklyAverage: document.getElementById("weeklyAverage"),
    weeklyChart: document.getElementById("weeklyChart"),

    activityTodayCount: document.getElementById("activityTodayCount"),
    snapshotMinutes: document.getElementById("snapshotMinutes"),
    snapshotSteps: document.getElementById("snapshotSteps"),

    // Activity form
    activityForm: document.getElementById("activityForm"),
    activityName: document.getElementById("activityName"),
    activityType: document.getElementById("activityType"),
    activityDate: document.getElementById("activityDate"),
    activitySteps: document.getElementById("activitySteps"),
    activityCalories: document.getElementById("activityCalories"),
    activityMinutes: document.getElementById("activityMinutes"),
    editingActivityId: document.getElementById("editingActivityId"),
    activityFormTitle: document.getElementById("activityFormTitle"),
    activitySubmitButton: document.getElementById("activitySubmitButton"),
    cancelEditButton: document.getElementById("cancelEditButton"),
    formFeedback: document.getElementById("formFeedback"),

    // Activity history
    activityList: document.getElementById("activityList"),
    activityCount: document.getElementById("activityCount"),

    // Water tracker
    waterValue: document.getElementById("waterValue"),
    waterGoalValue: document.getElementById("waterGoalValue"),
    waterProgress: document.getElementById("waterProgress"),
    waterPercent: document.getElementById("waterPercent"),
    waterGlassFill: document.getElementById("waterGlassFill"),
    waterGlassAmount: document.getElementById("waterGlassAmount"),
    waterTrackerValue: document.getElementById("waterTrackerValue"),
    waterTrackerGoal: document.getElementById("waterTrackerGoal"),
    waterTrackerProgress: document.getElementById("waterTrackerProgress"),
    waterMessage: document.getElementById("waterMessage"),
    waterAddButton: document.getElementById("waterAddButton"),
    waterRemoveButton: document.getElementById("waterRemoveButton"),
    waterResetButton: document.getElementById("waterResetButton"),

    // Calendar
    calendarGrid: document.getElementById("calendarGrid"),
    calendarMonthLabel: document.getElementById("calendarMonthLabel"),
    calendarPrevButton: document.getElementById("calendarPrevButton"),
    calendarNextButton: document.getElementById("calendarNextButton"),
    calendarSelectedDate: document.getElementById("calendarSelectedDate"),
    selectedDayActivities: document.getElementById("selectedDayActivities"),
    selectedDayCalories: document.getElementById("selectedDayCalories"),
    selectedDayMinutes: document.getElementById("selectedDayMinutes"),
    selectedDayList: document.getElementById("selectedDayList"),

    // Analytics
    analyticsPeriod: document.getElementById("analyticsPeriod"),
    analyticsSteps: document.getElementById("analyticsSteps"),
    analyticsCalories: document.getElementById("analyticsCalories"),
    analyticsMinutes: document.getElementById("analyticsMinutes"),
    analyticsActivities: document.getElementById("analyticsActivities"),

    // Goals
    goalsForm: document.getElementById("goalsForm"),
    stepsGoalInput: document.getElementById("stepsGoalInput"),
    caloriesGoalInput: document.getElementById("caloriesGoalInput"),
    minutesGoalInput: document.getElementById("minutesGoalInput"),
    waterGoalInput: document.getElementById("waterGoalInput"),
    goalFeedback: document.getElementById("goalFeedback"),

    goalStepsText: document.getElementById("goalStepsText"),
    goalCaloriesText: document.getElementById("goalCaloriesText"),
    goalMinutesText: document.getElementById("goalMinutesText"),
    goalWaterText: document.getElementById("goalWaterText"),

    goalStepsProgress: document.getElementById("goalStepsProgress"),
    goalCaloriesProgress: document.getElementById("goalCaloriesProgress"),
    goalMinutesProgress: document.getElementById("goalMinutesProgress"),
    goalWaterProgress: document.getElementById("goalWaterProgress"),

    // Profile
    profileForm: document.getElementById("profileForm"),
    profileNameInput: document.getElementById("profileNameInput"),
    profileNameDisplay: document.getElementById("profileNameDisplay"),
    profileCardName: document.getElementById("profileCardName"),
    profileAvatar: document.getElementById("profileAvatar"),
    largeProfileAvatar: document.getElementById("largeProfileAvatar"),
    profileFeedback: document.getElementById("profileFeedback"),

    // Navigation and settings
    mobileMenuButton: document.getElementById("mobileMenuButton"),
    sidebar: document.getElementById("sidebar"),
    resetDataButton: document.getElementById("resetDataButton")
};


/* =========================================================
   2. STORAGE KEYS AND DEFAULT SETTINGS
========================================================= */

const STORAGE_KEYS = {
    activities: "fittrack-activities",
    goals: "fittrack-goals",
    water: "fittrack-water",
    profile: "fittrack-profile"
};

const DEFAULT_GOALS = {
    steps: 10000,
    calories: 500,
    minutes: 60,
    water: 2000
};

const DEFAULT_PROFILE = {
    name: "Fitness Member"
};

const WATER_INCREMENT = 250;


/* =========================================================
   3. APPLICATION STATE
========================================================= */

let activities = [];
let goals = { ...DEFAULT_GOALS };
let waterRecords = {};
let profile = { ...DEFAULT_PROFILE };

let calendarCursor = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
);

let selectedCalendarDate = getLocalDateString(new Date());

let stepsChartInstance = null;
let caloriesChartInstance = null;
let workoutChartInstance = null;


/* =========================================================
   4. HELPER FUNCTIONS
========================================================= */

// Generate a local YYYY-MM-DD date string.

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Parse a YYYY-MM-DD date without UTC conversion.

function parseLocalDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);

    return new Date(year, month - 1, day);
}


// Get today's date.

function getToday() {
    return getLocalDateString(new Date());
}


// Format numbers.

function formatNumber(value) {
    return Number(value || 0).toLocaleString("en-IN");
}


// Format a date for display.

function formatDate(dateString) {
    const date = parseLocalDate(dateString);

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}


// Format dates with weekday.

function formatLongDate(dateString) {
    const date = parseLocalDate(dateString);

    return date.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// Get the percentage of a goal completed.

function getPercentage(value, goal) {
    if (!goal || goal <= 0) return 0;

    return Math.round((value / goal) * 100);
}


// Limit progress bars to 100%.

function setProgress(element, value, goal) {
    if (!element) return;

    const percentage = getPercentage(value, goal);

    element.style.width = `${Math.min(percentage, 100)}%`;
}


// Get the beginning of a date range.

function getDateOffset(daysAgo) {
    const date = new Date();

    date.setDate(date.getDate() - daysAgo);

    return getLocalDateString(date);
}


// Create a unique activity ID.

function createActivityId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
        return window.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}


// Safely read JSON from LocalStorage.

function readStorage(key, fallback) {
    try {
        const storedValue = localStorage.getItem(key);

        if (storedValue === null) {
            return fallback;
        }

        return JSON.parse(storedValue);

    } catch (error) {
        console.error(`Could not read ${key}:`, error);

        return fallback;
    }
}


// Save data to LocalStorage.

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;

    } catch (error) {
        console.error(`Could not save ${key}:`, error);
        return false;
    }
}


// Update feedback messages.

function showFeedback(element, message, isError = false) {
    if (!element) return;

    element.textContent = message;

    element.classList.toggle("error", isError);
}


/* =========================================================
   5. LOAD AND SAVE APPLICATION DATA
========================================================= */

function loadApplicationData() {

    const savedActivities = readStorage(
        STORAGE_KEYS.activities,
        []
    );

    activities = Array.isArray(savedActivities)
        ? savedActivities.filter(activity => {
            return activity &&
                typeof activity.id === "string" &&
                typeof activity.date === "string" &&
                typeof activity.name === "string" &&
                typeof activity.type === "string" &&
                Number.isFinite(Number(activity.steps)) &&
                Number.isFinite(Number(activity.calories)) &&
                Number.isFinite(Number(activity.minutes));
        })
        : [];


    const savedGoals = readStorage(
        STORAGE_KEYS.goals,
        {}
    );

    goals = { ...DEFAULT_GOALS };

    if (savedGoals && typeof savedGoals === "object") {
        Object.keys(DEFAULT_GOALS).forEach(key => {
            const value = Number(savedGoals[key]);

            if (Number.isFinite(value) && value > 0) {
                goals[key] = value;
            }
        });
    }


    const savedWater = readStorage(
        STORAGE_KEYS.water,
        {}
    );

    waterRecords =
        savedWater &&
        typeof savedWater === "object" &&
        !Array.isArray(savedWater)
            ? savedWater
            : {};


    const savedProfile = readStorage(
        STORAGE_KEYS.profile,
        DEFAULT_PROFILE
    );

    profile = {
        ...DEFAULT_PROFILE,
        ...(savedProfile &&
            typeof savedProfile === "object" &&
            !Array.isArray(savedProfile)
                ? savedProfile
                : {})
    };

    if (typeof profile.name !== "string" || !profile.name.trim()) {
        profile.name = DEFAULT_PROFILE.name;
    }

    profile.name = profile.name.trim();
}


function saveActivities() {
    return saveStorage(STORAGE_KEYS.activities, activities);
}


function saveGoals() {
    return saveStorage(STORAGE_KEYS.goals, goals);
}


function saveWaterRecords() {
    return saveStorage(STORAGE_KEYS.water, waterRecords);
}


function saveProfile() {
    return saveStorage(STORAGE_KEYS.profile, profile);
}


/* =========================================================
   6. ACTIVITY DATA CALCULATIONS
========================================================= */

function getActivitiesForDate(dateString) {
    return activities.filter(activity => activity.date === dateString);
}


function calculateActivityStats(activityArray) {

    return activityArray.reduce((total, activity) => {

        total.steps += Number(activity.steps) || 0;
        total.calories += Number(activity.calories) || 0;
        total.minutes += Number(activity.minutes) || 0;

        return total;

    }, {
        steps: 0,
        calories: 0,
        minutes: 0
    });
}


function getTodayStats() {
    return calculateActivityStats(
        getActivitiesForDate(getToday())
    );
}


function getTodayWater() {
    const value = Number(waterRecords[getToday()]) || 0;

    return Math.max(0, value);
}


/* =========================================================
   7. DASHBOARD DATE AND PROFILE
========================================================= */

function updateDateDisplay() {

    const today = new Date();

    const longDate = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const shortDate = today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    if (elements.currentDate) {
        elements.currentDate.textContent = longDate.toUpperCase();
    }

    if (elements.dashboardDate) {
        elements.dashboardDate.textContent = shortDate;
    }
}


function updateProfileDisplay() {

    const name = profile.name.trim() || DEFAULT_PROFILE.name;

    const initial = name.charAt(0).toUpperCase();

    if (elements.dashboardName) {
        elements.dashboardName.textContent =
            name === DEFAULT_PROFILE.name ? "there" : name.split(" ")[0];
    }

    if (elements.profileNameDisplay) {
        elements.profileNameDisplay.textContent = name;
    }

    if (elements.profileCardName) {
        elements.profileCardName.textContent = name;
    }

    if (elements.profileAvatar) {
        elements.profileAvatar.textContent = initial;
    }

    if (elements.largeProfileAvatar) {
        elements.largeProfileAvatar.textContent = initial;
    }

    if (elements.profileNameInput) {
        elements.profileNameInput.value =
            name === DEFAULT_PROFILE.name ? "" : name;
    }
}


/* =========================================================
   8. UPDATE DAILY DASHBOARD
========================================================= */

function updateDashboard() {

    const stats = getTodayStats();

    const water = getTodayWater();

    // Update daily numbers.

    elements.stepsValue.textContent =
        formatNumber(stats.steps);

    elements.caloriesValue.textContent =
        formatNumber(stats.calories);

    elements.minutesValue.textContent =
        formatNumber(stats.minutes);


    // Update goal labels.

    elements.stepsGoalLabel.textContent =
        `/ ${formatNumber(goals.steps)}`;

    elements.caloriesGoalLabel.textContent =
        `/ ${formatNumber(goals.calories)} kcal`;

    elements.minutesGoalLabel.textContent =
        `/ ${formatNumber(goals.minutes)} min`;


    // Update progress bars.

    setProgress(
        elements.stepsProgress,
        stats.steps,
        goals.steps
    );

    setProgress(
        elements.caloriesProgress,
        stats.calories,
        goals.calories
    );

    setProgress(
        elements.minutesProgress,
        stats.minutes,
        goals.minutes
    );


    // Update progress percentages.

    elements.stepsPercent.textContent =
        `${getPercentage(stats.steps, goals.steps)}%`;

    elements.caloriesPercent.textContent =
        `${getPercentage(stats.calories, goals.calories)}%`;

    elements.minutesPercent.textContent =
        `${getPercentage(stats.minutes, goals.minutes)}%`;


    // Update today's activity summary.

    const todayActivities = getActivitiesForDate(getToday());

    elements.activityTodayCount.textContent =
        `${todayActivities.length} activities`;

    elements.snapshotMinutes.textContent =
        `${formatNumber(stats.minutes)} min`;

    elements.snapshotSteps.textContent =
        `${formatNumber(stats.steps)} steps`;


    // Update water section.

    updateWaterDisplay(water);


    // Update custom goal progress.

    updateGoalProgress(stats, water);

}


/* =========================================================
   9. WATER INTAKE TRACKER
========================================================= */

function updateWaterDisplay(currentWater = getTodayWater()) {

    const percentage = getPercentage(currentWater, goals.water);

    const progress = Math.min(percentage, 100);

    // Dashboard water card.

    elements.waterValue.textContent =
        formatNumber(currentWater);

    elements.waterGoalValue.textContent =
        `/ ${formatNumber(goals.water)} ml`;

    elements.waterPercent.textContent =
        `${percentage}%`;

    setProgress(
        elements.waterProgress,
        currentWater,
        goals.water
    );


    // Water tracker section.

    elements.waterTrackerValue.textContent =
        `${formatNumber(currentWater)} ml`;

    elements.waterTrackerGoal.textContent =
        `${formatNumber(goals.water)} ml`;

    setProgress(
        elements.waterTrackerProgress,
        currentWater,
        goals.water
    );


    // Water glass visualization.

    elements.waterGlassFill.style.height =
        `${progress}%`;

    elements.waterGlassAmount.textContent =
        `${formatNumber(currentWater)} ml`;


    // Feedback message.

    if (currentWater === 0) {

        elements.waterMessage.textContent =
            "Start tracking your water intake today.";

    } else if (currentWater >= goals.water) {

        elements.waterMessage.textContent =
            "Great job! You've reached your daily hydration goal.";

    } else {

        const remaining = Math.max(
            goals.water - currentWater,
            0
        );

        elements.waterMessage.textContent =
            `${formatNumber(remaining)} ml left to reach your daily goal.`;
    }


    // Disable controls when appropriate.

    elements.waterRemoveButton.disabled = currentWater <= 0;
}


function changeWaterIntake(amount) {

    const today = getToday();

    const currentWater = getTodayWater();

    const newWater = Math.max(
        0,
        currentWater + amount
    );

    waterRecords[today] = newWater;

    saveWaterRecords();

    updateWaterDisplay(newWater);

    updateDashboard();

}


function resetWaterIntake() {

    const confirmed = confirm(
        "Reset today's water intake?"
    );

    if (!confirmed) return;

    waterRecords[getToday()] = 0;

    saveWaterRecords();

    updateDashboard();
}


/* =========================================================
   10. CUSTOM FITNESS GOALS
========================================================= */

function loadGoalInputs() {

    elements.stepsGoalInput.value = goals.steps;

    elements.caloriesGoalInput.value = goals.calories;

    elements.minutesGoalInput.value = goals.minutes;

    elements.waterGoalInput.value = goals.water;
}


function updateGoalProgress(stats = getTodayStats(), water = getTodayWater()) {

    // Steps.

    elements.goalStepsText.textContent =
        `${formatNumber(stats.steps)} / ${formatNumber(goals.steps)}`;

    setProgress(
        elements.goalStepsProgress,
        stats.steps,
        goals.steps
    );


    // Calories.

    elements.goalCaloriesText.textContent =
        `${formatNumber(stats.calories)} / ${formatNumber(goals.calories)} kcal`;

    setProgress(
        elements.goalCaloriesProgress,
        stats.calories,
        goals.calories
    );


    // Minutes.

    elements.goalMinutesText.textContent =
        `${formatNumber(stats.minutes)} / ${formatNumber(goals.minutes)} min`;

    setProgress(
        elements.goalMinutesProgress,
        stats.minutes,
        goals.minutes
    );


    // Water.

    elements.goalWaterText.textContent =
        `${formatNumber(water)} / ${formatNumber(goals.water)} ml`;

    setProgress(
        elements.goalWaterProgress,
        water,
        goals.water
    );
}


function handleGoalsSubmit(event) {

    event.preventDefault();

    const newGoals = {
        steps: Number(elements.stepsGoalInput.value),
        calories: Number(elements.caloriesGoalInput.value),
        minutes: Number(elements.minutesGoalInput.value),
        water: Number(elements.waterGoalInput.value)
    };


    const validGoals = Object.values(newGoals).every(value => {
        return Number.isFinite(value) &&
            value > 0;
    });

    if (!validGoals) {

        showFeedback(
            elements.goalFeedback,
            "Please enter valid goals greater than zero.",
            true
        );

        return;
    }


    goals = newGoals;

    const saved = saveGoals();

    updateDashboard();

    updateAnalytics();

    showFeedback(
        elements.goalFeedback,
        saved
            ? "Your fitness goals have been updated successfully."
            : "Goals updated for this session, but could not be saved to browser storage."
    );

}


/* =========================================================
   11. ADD AND EDIT ACTIVITIES
========================================================= */

function resetActivityForm() {

    elements.activityForm.reset();

    elements.editingActivityId.value = "";

    elements.activityDate.value = getToday();

    elements.activitySteps.value = 0;

    elements.activityFormTitle.textContent =
        "Add a new activity";

    elements.activitySubmitButton.textContent =
        "+ Save activity";

    elements.cancelEditButton.hidden = true;

    showFeedback(elements.formFeedback, "");
}


function handleActivitySubmit(event) {

    event.preventDefault();

    const name = elements.activityName.value.trim();

    const type = elements.activityType.value;

    const date = elements.activityDate.value;

    const steps = Number(elements.activitySteps.value);

    const calories = Number(elements.activityCalories.value);

    const minutes = Number(elements.activityMinutes.value);


    // Validate required fields.

    if (!name || !type || !date) {

        showFeedback(
            elements.formFeedback,
            "Please complete all required fields.",
            true
        );

        return;
    }


    // Validate numbers.

    if (
        !Number.isFinite(steps) ||
        !Number.isFinite(calories) ||
        !Number.isFinite(minutes) ||
        steps < 0 ||
        calories < 0 ||
        minutes <= 0 ||
        steps > 100000 ||
        calories > 10000 ||
        minutes > 1440
    ) {

        showFeedback(
            elements.formFeedback,
            "Please enter valid activity measurements.",
            true
        );

        return;
    }


    const editingId = elements.editingActivityId.value;

    const existingActivity = editingId
        ? activities.find(activity => activity.id === editingId)
        : null;


    const activity = {
        id: editingId || createActivityId(),
        name,
        type,
        date,
        steps,
        calories,
        minutes,
        createdAt: existingActivity
            ? existingActivity.createdAt
            : new Date().toISOString()
    };


    if (editingId) {

        activities = activities.map(item => {
            return item.id === editingId
                ? activity
                : item;
        });

    } else {

        activities.push(activity);

    }


    const saved = saveActivities();

    if (!saved) {

        showFeedback(
            elements.formFeedback,
            "Could not save your activity. Your browser storage may be full.",
            true
        );

        return;
    }


    resetActivityForm();

    refreshApplication();

    showFeedback(
        elements.formFeedback,
        editingId
            ? "Activity updated successfully!"
            : "Activity saved successfully!"
    );

}


function editActivity(activityId) {

    const activity = activities.find(item => {
        return item.id === activityId;
    });

    if (!activity) return;


    elements.activityName.value = activity.name;

    elements.activityType.value = activity.type;

    elements.activityDate.value = activity.date;

    elements.activitySteps.value = activity.steps;

    elements.activityCalories.value = activity.calories;

    elements.activityMinutes.value = activity.minutes;

    elements.editingActivityId.value = activity.id;


    elements.activityFormTitle.textContent =
        "Edit activity";

    elements.activitySubmitButton.textContent =
        "Save changes";

    elements.cancelEditButton.hidden = false;


    showFeedback(
        elements.formFeedback,
        "You are editing an existing activity."
    );


    document.getElementById("activity").scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================================
   12. DELETE ACTIVITIES
========================================================= */

function deleteActivity(activityId) {

    const activity = activities.find(item => {
        return item.id === activityId;
    });

    if (!activity) return;


    const confirmed = confirm(
        `Delete "${activity.name}" from your activity history?`
    );

    if (!confirmed) return;


    activities = activities.filter(item => {
        return item.id !== activityId;
    });


    saveActivities();


    if (elements.editingActivityId.value === activityId) {
        resetActivityForm();
    }


    refreshApplication();
}


/* =========================================================
   13. ACTIVITY HISTORY DISPLAY
========================================================= */

const activityIcons = {
    Walking: "🚶",
    Running: "🏃",
    Cycling: "🚴",
    Gym: "🏋️",
    Yoga: "🧘",
    Swimming: "🏊",
    Sports: "⚽",
    Other: "💪"
};


function createActivityElement(activity) {

    const item = document.createElement("div");

    item.className = "activity-item";


    const icon = document.createElement("div");

    icon.className = "activity-icon";

    icon.textContent = activityIcons[activity.type] || "💪";


    const details = document.createElement("div");

    details.className = "activity-details";


    const title = document.createElement("h4");

    title.textContent = activity.name;


    const subtitle = document.createElement("p");

    subtitle.textContent =
        `${activity.type} · ${formatDate(activity.date)}`;


    details.append(title, subtitle);


    const metrics = document.createElement("div");

    metrics.className = "activity-metrics";

    metrics.innerHTML = `
        <span><strong>${formatNumber(activity.steps)}</strong> steps</span>
        <span><strong>${formatNumber(activity.calories)}</strong> kcal</span>
        <span><strong>${formatNumber(activity.minutes)}</strong> min</span>
    `;


    const actions = document.createElement("div");

    actions.className = "activity-actions";


    const editButton = document.createElement("button");

    editButton.type = "button";

    editButton.className = "activity-action-button";

    editButton.textContent = "✎";

    editButton.title = "Edit activity";

    editButton.setAttribute(
        "aria-label",
        `Edit ${activity.name}`
    );

    editButton.addEventListener("click", () => {
        editActivity(activity.id);
    });


    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className = "activity-action-button delete";

    deleteButton.textContent = "×";

    deleteButton.title = "Delete activity";

    deleteButton.setAttribute(
        "aria-label",
        `Delete ${activity.name}`
    );

    deleteButton.addEventListener("click", () => {
        deleteActivity(activity.id);
    });


    actions.append(editButton, deleteButton);

    item.append(icon, details, metrics, actions);

    return item;
}


function renderActivityList() {

    elements.activityList.replaceChildren();


    const sortedActivities = [...activities].sort((a, b) => {

        if (a.date !== b.date) {
            return b.date.localeCompare(a.date);
        }

        return new Date(b.createdAt) - new Date(a.createdAt);
    });


    elements.activityCount.textContent =
        `${activities.length} ${activities.length === 1 ? "activity" : "activities"}`;


    if (sortedActivities.length === 0) {

        const emptyState = document.createElement("div");

        emptyState.className = "empty-state";

        const icon = document.createElement("div");

        icon.className = "empty-state-icon";

        icon.textContent = "+";

        const heading = document.createElement("h3");

        heading.textContent = "No activities yet";

        const paragraph = document.createElement("p");

        paragraph.textContent =
            "Your completed workouts will appear here.";

        emptyState.append(icon, heading, paragraph);

        elements.activityList.appendChild(emptyState);

        return;
    }


    sortedActivities.forEach(activity => {

        elements.activityList.appendChild(
            createActivityElement(activity)
        );

    });

}


/* =========================================================
   14. WEEKLY ACTIVITY CHART
========================================================= */

function renderWeeklyChart() {

    elements.weeklyChart.replaceChildren();

    const weeklyData = [];

    let totalSteps = 0;


    for (let i = 6; i >= 0; i--) {

        const date = getDateOffset(i);

        const stats = calculateActivityStats(
            getActivitiesForDate(date)
        );

        weeklyData.push({
            date,
            steps: stats.steps
        });

        totalSteps += stats.steps;
    }


    const average = Math.round(totalSteps / 7);

    elements.weeklySteps.textContent =
        formatNumber(totalSteps);

    elements.weeklyAverage.textContent =
        formatNumber(average);


    const maximumSteps = Math.max(
        ...weeklyData.map(day => day.steps),
        goals.steps,
        1
    );


    weeklyData.forEach(day => {

        const column = document.createElement("div");

        column.className = "chart-column";


        if (day.date === getToday()) {
            column.classList.add("active");
        }


        const bar = document.createElement("div");

        bar.className = "chart-bar";

        const height = day.steps > 0
            ? Math.max((day.steps / maximumSteps) * 100, 4)
            : 3;

        bar.style.height = `${height}%`;

        bar.title = `${formatNumber(day.steps)} steps`;


        const label = document.createElement("span");

        label.textContent = parseLocalDate(day.date)
            .toLocaleDateString("en-IN", {
                weekday: "short"
            });


        column.append(bar, label);

        elements.weeklyChart.appendChild(column);

    });

}


/* =========================================================
   15. CALENDAR AND WORKOUT HISTORY
========================================================= */

function renderCalendar() {

    elements.calendarGrid.replaceChildren();


    const year = calendarCursor.getFullYear();

    const month = calendarCursor.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(year, month + 1, 0).getDate();


    elements.calendarMonthLabel.textContent =
        calendarCursor.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        });


    // Empty spaces before the first day.

    for (let i = 0; i < firstDay; i++) {

        const emptyCell = document.createElement("div");

        emptyCell.className = "calendar-day empty";

        elements.calendarGrid.appendChild(emptyCell);

    }


    const datesWithActivities = new Set(
        activities.map(activity => activity.date)
    );


    // Generate calendar days.

    for (let day = 1; day <= daysInMonth; day++) {

        const date = new Date(year, month, day);

        const dateString = getLocalDateString(date);

        const button = document.createElement("button");

        button.type = "button";

        button.className = "calendar-day";

        button.textContent = day;

        button.setAttribute(
            "aria-label",
            `View activities for ${formatDate(dateString)}`
        );


        if (dateString === getToday()) {
            button.classList.add("today");
        }


        if (datesWithActivities.has(dateString)) {
            button.classList.add("has-activity");
        }


        if (dateString === selectedCalendarDate) {
            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");
        } else {
            button.setAttribute("aria-pressed", "false");
        }


        button.addEventListener("click", () => {

            selectedCalendarDate = dateString;

            renderCalendar();

            renderSelectedDay();
        });


        elements.calendarGrid.appendChild(button);

    }


    // Disable moving beyond the current month.

    const currentMonth = new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        1
    );

    const displayedMonth = new Date(year, month, 1);

    elements.calendarNextButton.disabled =
        displayedMonth >= currentMonth;

}


function changeCalendarMonth(direction) {

    const nextMonth = new Date(
        calendarCursor.getFullYear(),
        calendarCursor.getMonth() + direction,
        1
    );


    const currentMonth = new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        1
    );


    if (nextMonth > currentMonth) return;


    calendarCursor = nextMonth;


    // Select the first day of the displayed month.

    const firstDayString = getLocalDateString(nextMonth);

    selectedCalendarDate = firstDayString;


    renderCalendar();

    renderSelectedDay();

}


function renderSelectedDay() {

    const dayActivities = getActivitiesForDate(
        selectedCalendarDate
    );

    const stats = calculateActivityStats(dayActivities);


    elements.calendarSelectedDate.textContent =
        formatLongDate(selectedCalendarDate);


    elements.selectedDayActivities.textContent =
        dayActivities.length;

    elements.selectedDayCalories.textContent =
        `${formatNumber(stats.calories)} kcal`;

    elements.selectedDayMinutes.textContent =
        `${formatNumber(stats.minutes)} min`;


    elements.selectedDayList.replaceChildren();


    if (dayActivities.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-state";

        empty.textContent = "No activities recorded on this date.";

        elements.selectedDayList.appendChild(empty);

        return;
    }


    dayActivities.forEach(activity => {

        const row = document.createElement("div");

        row.className = "selected-day-activity";


        const name = document.createElement("strong");

        name.textContent =
            `${activityIcons[activity.type] || "💪"} ${activity.name}`;


        const duration = document.createElement("span");

        duration.textContent =
            `${formatNumber(activity.minutes)} min`;


        row.append(name, duration);

        elements.selectedDayList.appendChild(row);

    });

}


/* =========================================================
   16. ANALYTICS DATA
========================================================= */

function getAnalyticsData(period) {

    const days = period === "monthly" ? 30 : 7;

    const data = [];

    for (let i = days - 1; i >= 0; i--) {

        const date = getDateOffset(i);

        const stats = calculateActivityStats(
            getActivitiesForDate(date)
        );

        data.push({
            date,
            label: parseLocalDate(date).toLocaleDateString(
                "en-IN",
                period === "monthly"
                    ? { day: "numeric", month: "short" }
                    : { weekday: "short" }
            ),
            steps: stats.steps,
            calories: stats.calories,
            minutes: stats.minutes
        });

    }

    return data;
}


/* =========================================================
   17. CHART.JS ANALYTICS
========================================================= */

function destroyCharts() {

    if (stepsChartInstance) {
        stepsChartInstance.destroy();
        stepsChartInstance = null;
    }

    if (caloriesChartInstance) {
        caloriesChartInstance.destroy();
        caloriesChartInstance = null;
    }

    if (workoutChartInstance) {
        workoutChartInstance.destroy();
        workoutChartInstance = null;
    }

}


function createLineChart(canvas, labels, data, label, color) {

    if (!window.Chart || !canvas) return null;


    return new Chart(canvas, {

        type: "line",

        data: {
            labels,

            datasets: [{
                label,
                data,

                borderColor: color,

                backgroundColor: "rgba(116, 151, 126, 0.12)",

                borderWidth: 2.5,

                fill: true,

                tension: 0.4,

                pointRadius: 3,

                pointHoverRadius: 6,

                pointBackgroundColor: color,

                pointBorderWidth: 0
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: "index"
            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: "#243d32",
                    padding: 12,
                    cornerRadius: 8
                }
            },

            scales: {

                x: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: "#849087",
                        maxTicksLimit: 8,
                        font: {
                            size: 10
                        }
                    },

                    border: {
                        display: false
                    }
                },

                y: {
                    beginAtZero: true,

                    grid: {
                        color: "#edf0eb"
                    },

                    ticks: {
                        color: "#849087",
                        font: {
                            size: 10
                        }
                    },

                    border: {
                        display: false
                    }
                }
            }
        }
    });

}


function createWorkoutChart(canvas) {

    if (!window.Chart || !canvas) return null;


    const period = elements.analyticsPeriod.value;

    const days = period === "monthly" ? 30 : 7;

    const startDate = getDateOffset(days - 1);


    const periodActivities = activities.filter(activity => {
        return activity.date >= startDate &&
            activity.date <= getToday();
    });


    const workoutCounts = {};

    periodActivities.forEach(activity => {

        workoutCounts[activity.type] =
            (workoutCounts[activity.type] || 0) + activity.minutes;

    });


    let labels = Object.keys(workoutCounts);

    let data = Object.values(workoutCounts);

    const hasData = data.length > 0;


    if (!hasData) {
        labels = ["No activity"];
        data = [1];
    }


    const palette = [
        "#365849",
        "#91aa85",
        "#d6e5a4",
        "#d99b70",
        "#83a9bb",
        "#a393c6",
        "#c56c65",
        "#b7c6bb"
    ];


    return new Chart(canvas, {

        type: "doughnut",

        data: {

            labels,

            datasets: [{

                data,

                backgroundColor: hasData
                    ? palette.slice(0, data.length)
                    : ["#e9ece5"],

                borderWidth: 3,

                borderColor: "#ffffff",

                hoverOffset: 7
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            cutout: "68%",

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {
                        color: "#849087",
                        padding: 17,
                        usePointStyle: true,
                        pointStyle: "circle",
                        font: {
                            size: 11
                        }
                    }
                },

                tooltip: {

                    callbacks: {

                        label(context) {

                            if (!hasData) {
                                return "No activities recorded";
                            }

                            return `${context.label}: ${context.raw} minutes`;
                        }
                    }
                }
            }
        }
    });

}


/* =========================================================
   18. UPDATE ANALYTICS DASHBOARD
========================================================= */

function updateAnalytics() {

    if (!elements.analyticsPeriod) return;


    const period = elements.analyticsPeriod.value || "weekly";

    const data = getAnalyticsData(period);


    const totalSteps = data.reduce(
        (sum, day) => sum + day.steps,
        0
    );

    const totalCalories = data.reduce(
        (sum, day) => sum + day.calories,
        0
    );

    const totalMinutes = data.reduce(
        (sum, day) => sum + day.minutes,
        0
    );


    const startDate = getDateOffset(
        period === "monthly" ? 29 : 6
    );

    const periodActivities = activities.filter(activity => {
        return activity.date >= startDate &&
            activity.date <= getToday();
    });


    // Update summary cards.

    elements.analyticsSteps.textContent =
        formatNumber(totalSteps);

    elements.analyticsCalories.textContent =
        formatNumber(totalCalories);

    elements.analyticsMinutes.textContent =
        `${formatNumber(totalMinutes)} min`;

    elements.analyticsActivities.textContent =
        periodActivities.length;


    // Rebuild charts.

    destroyCharts();


    const labels = data.map(day => day.label);

    stepsChartInstance = createLineChart(
        document.getElementById("stepsChart"),
        labels,
        data.map(day => day.steps),
        "Steps",
        "#365849"
    );


    caloriesChartInstance = createLineChart(
        document.getElementById("caloriesChart"),
        labels,
        data.map(day => day.calories),
        "Calories",
        "#d99b70"
    );


    workoutChartInstance = createWorkoutChart(
        document.getElementById("workoutChart")
    );

}


/* =========================================================
   19. PROFILE SETTINGS
========================================================= */

function handleProfileSubmit(event) {

    event.preventDefault();

    const name = elements.profileNameInput.value.trim();


    if (!name) {

        showFeedback(
            elements.profileFeedback,
            "Please enter your name.",
            true
        );

        return;
    }


    profile.name = name;

    const saved = saveProfile();

    updateProfileDisplay();


    showFeedback(
        elements.profileFeedback,
        saved
            ? "Your profile has been updated successfully."
            : "Profile updated for this session, but could not be saved to browser storage."
    );

}


/* =========================================================
   20. RESET APPLICATION DATA
========================================================= */

function resetApplicationData() {

    const confirmed = confirm(
        "Are you sure you want to reset FitTrack? This will permanently clear all saved activities, water records, goals and profile information from this browser."
    );

    if (!confirmed) return;


    // Restore defaults.

    activities = [];

    goals = { ...DEFAULT_GOALS };

    waterRecords = {};

    profile = { ...DEFAULT_PROFILE };


    // Clear saved data.

    Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });


    // Reset calendar.

    calendarCursor = new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        1
    );

    selectedCalendarDate = getToday();


    // Reset forms.

    resetActivityForm();

    loadGoalInputs();


    // Refresh profile.

    updateProfileDisplay();


    // Refresh everything.

    refreshApplication();

    showFeedback(
        elements.profileFeedback,
        "Your FitTrack data has been reset successfully."
    );

}


/* =========================================================
   21. NAVIGATION
========================================================= */

function setupNavigation() {

    const navLinks = document.querySelectorAll(".nav-link");


    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");


            if (elements.sidebar) {
                elements.sidebar.classList.remove("open");
            }

        });

    });


    // Mobile sidebar.

    elements.mobileMenuButton.addEventListener("click", () => {

        elements.sidebar.classList.toggle("open");

    });


    // Close sidebar when clicking outside it.

    document.addEventListener("click", event => {

        if (!elements.sidebar || !elements.mobileMenuButton) return;

        const clickedInsideSidebar =
            elements.sidebar.contains(event.target);

        const clickedMenuButton =
            elements.mobileMenuButton.contains(event.target);

        if (
            !clickedInsideSidebar &&
            !clickedMenuButton &&
            window.innerWidth <= 650
        ) {

            elements.sidebar.classList.remove("open");

        }

    });


    // Update active section while scrolling.

    const sections = document.querySelectorAll(
        "#dashboard, .page-section"
    );


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            const visibleSections = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) => {
                    return b.intersectionRatio - a.intersectionRatio;
                });

            if (visibleSections.length === 0) return;

            const currentId = visibleSections[0].target.id;

            navLinks.forEach(link => {

                const isActive =
                    link.getAttribute("href") === `#${currentId}`;

                link.classList.toggle("active", isActive);

            });

        }, {
            rootMargin: "-20% 0px -65% 0px",
            threshold: [0, 0.1, 0.25, 0.5]
        });


        sections.forEach(section => {
            observer.observe(section);
        });

    }

}


/* =========================================================
   22. CONNECT EVENT LISTENERS
========================================================= */

function setupEventListeners() {

    // Activity form.

    elements.activityForm.addEventListener(
        "submit",
        handleActivitySubmit
    );


    elements.cancelEditButton.addEventListener(
        "click",
        resetActivityForm
    );


    // Water tracker.

    elements.waterAddButton.addEventListener("click", () => {
        changeWaterIntake(WATER_INCREMENT);
    });


    elements.waterRemoveButton.addEventListener("click", () => {
        changeWaterIntake(-WATER_INCREMENT);
    });


    elements.waterResetButton.addEventListener(
        "click",
        resetWaterIntake
    );


    // Custom goals.

    elements.goalsForm.addEventListener(
        "submit",
        handleGoalsSubmit
    );


    // Analytics filter.

    elements.analyticsPeriod.addEventListener(
        "change",
        updateAnalytics
    );


    // Calendar.

    elements.calendarPrevButton.addEventListener("click", () => {
        changeCalendarMonth(-1);
    });


    elements.calendarNextButton.addEventListener("click", () => {
        changeCalendarMonth(1);
    });


    // Profile.

    elements.profileForm.addEventListener(
        "submit",
        handleProfileSubmit
    );


    // Reset data.

    elements.resetDataButton.addEventListener(
        "click",
        resetApplicationData
    );

}


/* =========================================================
   23. REFRESH APPLICATION
========================================================= */

function refreshApplication() {

    updateDashboard();

    renderWeeklyChart();

    renderActivityList();

    renderCalendar();

    renderSelectedDay();

    updateAnalytics();

}


/* =========================================================
   24. INITIALIZE APPLICATION
========================================================= */

function initializeApp() {

    // Load previously saved information.

    loadApplicationData();


    // Initialize dashboard.

    updateDateDisplay();

    updateProfileDisplay();

    loadGoalInputs();


    // Set default activity date.

    elements.activityDate.value = getToday();


    // Register events.

    setupEventListeners();

    setupNavigation();


    // Render all sections.

    refreshApplication();


    console.log(
        "FitTrack initialized successfully."
    );

}


// Start the application.

document.addEventListener("DOMContentLoaded", initializeApp);
