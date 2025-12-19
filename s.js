// Load reminders from storage or start empty
let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

function renderReminders() {
    const list = document.getElementById("reminderList");
    list.innerHTML = "";

    reminders.forEach(reminder => {
        const li = document.createElement("li");

        const time = new Date(reminder.datetime).toLocaleString();
        const status = reminder.triggered ? "Triggered" : "Pending";

        li.textContent = `${reminder.name} — ${time} — ${status} `;

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteReminder(reminder.id);

        li.appendChild(delBtn);
        list.appendChild(li);
    });
}


//deleting individual reminders
function deleteReminder(id) {
    reminders = reminders.filter(reminder => reminder.id !== id);
    localStorage.setItem("reminders", JSON.stringify(reminders));
    renderReminders();
}


function setReminder() {
    const name = document.getElementById("remName").value;
    const date = document.getElementById("remDate").value;
    const time = document.getElementById("remTime").value;

    if (!name || !date || !time) {
        alert("Please fill all fields");
        return;
    }

    const reminderTime = new Date(`${date}T${time}`).getTime();

    const reminder = {
        id: Date.now(),
        name: name,
        datetime: reminderTime,
        triggered: false
    };

    reminders.push(reminder);
    localStorage.setItem("reminders", JSON.stringify(reminders));
    renderReminders();

    alert("Reminder set for " + new Date(reminderTime).toLocaleString());
}

// Background checker
setInterval(() => {
    const now = Date.now();
    let changed = false;

    reminders.forEach(reminder => {
        if (!reminder.triggered && now >= reminder.datetime) {
            reminder.triggered = true;   // ✅ mark FIRST
            changed = true;
            alert(`Reminder: ${reminder.name}`);
        }
    });

    if (changed) {
        localStorage.setItem("reminders", JSON.stringify(reminders));
        renderReminders();
    }
}, 1000);

//To clear all the reminders visible on page 1
function clearAllReminders() {
    const confirmClear = confirm("Are you sure you want to delete all reminders?");
    if (!confirmClear) return;

    reminders = [];
    localStorage.removeItem("reminders");
    renderReminders();
}

//tio open the past triggered reminders
function openPastReminders() {
    window.open("past.html", "_blank");
}
function openImage(){
    open("background.png");
}


renderReminders();
