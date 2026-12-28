
console.log("Planner JavaScript is working!");

// 1. Select HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// 2. Create an empty tasks array
const savedTasks = localStorage.getItem("plannerTasks");

let tasks = savedTasks ? JSON.parse(savedTasks) : [];
function saveTasks() {
    localStorage.setItem("plannerTasks", JSON.stringify(tasks));

    console.log("Tasks saved:", tasks);

}

// 3. Listen for form submission
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();
    const taskDeadline = taskDate.value;

    if (taskName === "" || taskDeadline === "") {
        return;
    }

    // Create a new task object
    const newTask = {
        id: Date.now(),
        name: taskName,
        date: taskDeadline,
        completed: false
    };

    // Add task to array
    tasks.push(newTask);
    saveTasks();

    // Update the dashboard
    displayTasks();

    // Clear input fields
    taskInput.value = "";
    taskDate.value = "";

});

// 4. Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        // Create task card
        const taskElement = document.createElement("div");
        taskElement.classList.add("task-item");
        const now = new Date();
const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
);

const taskDate = new Date(task.date + "T00:00:00");

if (taskDate < today && !task.completed) {
    taskElement.classList.add("overdue");
}

        // Task name
        const heading = document.createElement("h3");
        heading.textContent = task.name;

        // Deadline
        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + task.date;

        // Completed styling
        if (task.completed) {
            heading.style.textDecoration = "line-through";
            heading.style.opacity = "0.5";
        }

        // Complete button
        const completeBtn = document.createElement("button");

        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";
completeBtn.addEventListener("click", function() {
        task.completed = !task.completed;
saveTasks();

displayTasks();
displayCompletedTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });
            saveTasks();

            displayTasks();

        });

        // Add elements to task card
        taskElement.appendChild(heading);
        taskElement.appendChild(deadline);
        taskElement.appendChild(completeBtn);
        taskElement.appendChild(deleteBtn);

        // Add task card to page
        taskList.appendChild(taskElement);

    });

    // Update statistics
    updateStatistics();

}

// 5. Update statistics
function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}
displayTasks();
const dashboardLink = document.getElementById("dashboardLink");
const myTasksLink = document.getElementById("myTasksLink");

const dashboardPage = document.getElementById("dashboardPage");
const myTasksPage = document.getElementById("myTasksPage");

dashboardLink.addEventListener("click", function(event) {
    event.preventDefault();

    dashboardPage.style.display = "block";
    myTasksPage.style.display = "block";

   dashboardPage.querySelector("header").scrollIntoView({
    behavior: "smooth",
    block: "start"

});
});

myTasksLink.addEventListener("click", function(event) {
    event.preventDefault();

    dashboardPage.style.display = "block";
    myTasksPage.style.display = "block";

    myTasksPage.scrollIntoView({ behavior: "smooth" });
});
const calendarLink = document.getElementById("calendarLink");
console.log("Calendar link found:", calendarLink);
const calendarPage = document.getElementById("calendarPage");

calendarLink.addEventListener("click", function(event) {
    event.preventDefault();

    console.log("Calendar clicked!");
    console.log("Calendar page:", calendarPage);

    calendarPage.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
const calendarDate = document.getElementById("calendarDate");


const calendarGrid = document.getElementById("calendarGrid");
const monthYear = document.getElementById("monthYear");
const calendarTasks = document.getElementById("calendarTasks");
const selectedDateLabel = document.getElementById("selectedDateLabel");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDate = "";

function displayMonthlyCalendar() {
    calendarGrid.innerHTML = "";

    const monthNames = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    monthYear.textContent =
        monthNames[currentMonth] + " " + currentYear;

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    weekdays.forEach(function(day) {
        const heading = document.createElement("div");
        heading.textContent = day;
        heading.classList.add("calendar-day-heading");
        calendarGrid.appendChild(heading);
    });

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        calendarGrid.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateString =
            currentYear + "-" +
            String(currentMonth + 1).padStart(2, "0") + "-" +
            String(day).padStart(2, "0");

        const dayButton = document.createElement("button");
        dayButton.type = "button";
        dayButton.textContent = day;
        dayButton.classList.add("calendar-day");

        const hasTasks = tasks.some(function(task) {
            return task.date === dateString;
        });

        if (hasTasks) {
            dayButton.classList.add("has-tasks");
        }

        if (dateString === selectedDate) {
            dayButton.classList.add("selected-day");
        }

        dayButton.addEventListener("click", function() {
            selectedDate = dateString;
            displayMonthlyCalendar();
            displaySelectedDateTasks();
        });

        calendarGrid.appendChild(dayButton);
    }
}

function displaySelectedDateTasks() {
    calendarTasks.innerHTML = "";

    if (selectedDate === "") {
        selectedDateLabel.textContent = "Select a date";
        return;
    }

    selectedDateLabel.textContent = "Tasks for " + selectedDate;

    const matchingTasks = tasks.filter(function(task) {
        return task.date === selectedDate;
    });

    if (matchingTasks.length === 0) {
        calendarTasks.textContent = "No tasks for this date.";
        return;
    }

    matchingTasks.forEach(function(task) {
        const taskItem = document.createElement("p");

        taskItem.textContent = task.name +
            (task.completed ? " (Completed)" : " (Pending)");

        calendarTasks.appendChild(taskItem);
    });
}

prevMonth.addEventListener("click", function() {
    currentMonth--;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    displayMonthlyCalendar();
});

nextMonth.addEventListener("click", function() {
    currentMonth++;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    displayMonthlyCalendar();
});

displayMonthlyCalendar();
const completedLink = document.getElementById("completedLink");
const completedPage = document.getElementById("completedPage");

completedLink.addEventListener("click", function(event) {
    event.preventDefault();

    completedPage.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    displayCompletedTasks();
});
function displayCompletedTasks() {
    const completedTaskList = document.getElementById("completedTaskList");

    completedTaskList.innerHTML = "";

    const finishedTasks = tasks.filter(function(task) {
        return task.completed === true;
    });

    if (finishedTasks.length === 0) {
        completedTaskList.textContent = "No completed tasks yet 🌷";
        return;
    }

    finishedTasks.forEach(function(task) {
        const taskItem = document.createElement("p");

        taskItem.textContent = "✓ " + task.name;

        completedTaskList.appendChild(taskItem);
    });
}