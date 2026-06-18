const calendarGrid = document.getElementById("calendarGrid");
const monthTitle = document.getElementById("monthTitle");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

async function getEvents() {
  try {
    const response = await fetch(`${API_URL}/events`);
    return await response.json();
  } catch (error) {
    console.log(error);
    return [];
  }
}

function formatTime(time) {
  if (!time) return "No Time";

  const [hour, minute] = time.split(":");
  let h = Number(hour);
  const ampm = h >= 12 ? "PM" : "AM";

  h = h % 12 || 12;

  return `${h}:${minute} ${ampm}`;
}

async function renderCalendar() {
  const events = await getEvents();

  calendarGrid.innerHTML = "";
  monthTitle.innerText = `${months[currentMonth]} ${currentYear}`;

  days.forEach((day) => {
    calendarGrid.innerHTML += `<div class="day-name">${day}</div>`;
  });

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    calendarGrid.innerHTML += `<div class="calendar-empty"></div>`;
  }

  for (let day = 1; day <= totalDays; day++) {
    const dateText =
      `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const dayEvents = events.filter((event) => event.date === dateText);

    const isToday =
      today.getFullYear() === currentYear &&
      today.getMonth() === currentMonth &&
      today.getDate() === day;

    let eventHTML = "";

    dayEvents.forEach((event) => {
      eventHTML += `
        <div class="small-event">
          <span class="event-time">📌 ${formatTime(event.time)}</span>
          <span class="event-title">${event.title}</span>
        </div>
      `;
    });

    calendarGrid.innerHTML += `
      <div class="calendar-day ${dayEvents.length > 0 ? "has-event" : ""} ${isToday ? "today-date" : ""}">
        <div class="day-number">${day}</div>
        ${eventHTML}
      </div>
    `;
  }
}

prevMonth.addEventListener("click", () => {
  currentMonth--;

  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }

  renderCalendar();
});

nextMonth.addEventListener("click", () => {
  currentMonth++;

  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }

  renderCalendar();
});

renderCalendar();