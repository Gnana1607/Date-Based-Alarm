const reminders = JSON.parse(localStorage.getItem("reminders")) || [];
const list = document.getElementById("pastList");
const now = Date.now();

reminders.forEach(reminder => {
    if (reminder.datetime < now) {
        const li = document.createElement("li");
        const time = new Date(reminder.datetime).toLocaleString();
        li.textContent = `${reminder.name} — ${time}`;
        list.appendChild(li);
    }
});

