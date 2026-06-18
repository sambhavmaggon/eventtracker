const eventsContainer = document.getElementById("eventsContainer");

async function loadHomeEvents() {
  try {
    const res = await fetch(`${API_URL}/events`);
    const events = await res.json();

    eventsContainer.innerHTML = "";

    if (events.length === 0) {
      eventsContainer.innerHTML = "<p>No events added yet.</p>";
      return;
    }

    events.forEach((event) => {
      eventsContainer.innerHTML += `
        <div class="event-card">
          <img src="${event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"}" alt="Event">
          <div class="event-content">
            <span class="badge">${event.category}</span>
            <h3>${event.title}</h3>
            <p class="event-meta">📍 ${event.location}</p>
            <p class="event-meta">📅 ${event.date} | ⏰ ${event.time}</p>
            <p>${event.description}</p>
          </div>
        </div>
      `;
    });
  } catch (error) {
    eventsContainer.innerHTML = "<p>Backend not connected. Start backend server.</p>";
  }
}

loadHomeEvents();