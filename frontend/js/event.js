const eventsContainer = document.getElementById("eventsContainer");

async function loadEvents() {
  const res = await fetch(`${API_URL}/events`);
  const events = await res.json();

  eventsContainer.innerHTML = "";

  events.forEach((event) => {
    eventsContainer.innerHTML += `
      <div class="event-card">
        <img src="${event.image}" alt="${event.title}">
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
}

loadEvents();