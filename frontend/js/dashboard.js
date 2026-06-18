const eventForm = document.getElementById("eventForm");
const eventsTable = document.getElementById("eventsTable");
const saveBtn = document.getElementById("saveBtn");

let allEvents = [];

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

async function loadEvents() {
  try {
    const res = await fetch(`${API_URL}/events`);
    allEvents = await res.json();

    eventsTable.innerHTML = "";

    const categories = new Set(allEvents.map(event => event.category));

    document.getElementById("totalEvents").innerText = allEvents.length;
    document.getElementById("upcomingEvents").innerText = allEvents.length;
    document.getElementById("totalCategories").innerText = categories.size;

    if (allEvents.length === 0) {
      eventsTable.innerHTML = `
        <tr>
          <td colspan="5">No events found. Add your first event.</td>
        </tr>
      `;
      return;
    }

    allEvents.forEach((event) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${event.title}</td>
        <td>${event.category}</td>
        <td>${event.location}</td>
        <td>${event.date}</td>
        <td>
          <button class="action-btn edit-btn" data-id="${event._id}">Edit</button>
          <button class="action-btn delete-btn" data-id="${event._id}">Delete</button>
        </td>
      `;

      eventsTable.appendChild(row);
    });
  } catch (error) {
    alert("Backend server error. Make sure backend is running.");
  }
}

eventForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("eventId").value;

  const eventData = {
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    location: document.getElementById("location").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    image: document.getElementById("image").value || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    description: document.getElementById("description").value
  };

  const url = id ? `${API_URL}/events/${id}` : `${API_URL}/events`;
  const method = id ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(eventData)
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Something went wrong");
      return;
    }

    alert(data.message);

    eventForm.reset();
    document.getElementById("eventId").value = "";
    saveBtn.innerText = "Save Event";

    loadEvents();
  } catch (error) {
    alert("Server error. Backend is not running or MongoDB is not connected.");
  }
});

eventsTable.addEventListener("click", async (e) => {
  const id = e.target.dataset.id;

  if (e.target.classList.contains("edit-btn")) {
    const event = allEvents.find(item => item._id === id);

    document.getElementById("eventId").value = event._id;
    document.getElementById("title").value = event.title;
    document.getElementById("category").value = event.category;
    document.getElementById("location").value = event.location;
    document.getElementById("date").value = event.date;
    document.getElementById("time").value = event.time;
    document.getElementById("image").value = event.image;
    document.getElementById("description").value = event.description;

    saveBtn.innerText = "Update Event";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  if (e.target.classList.contains("delete-btn")) {
    const confirmDelete = confirm("Are you sure you want to delete this event?");

    if (!confirmDelete) return;

    try {
      const res = await fetch(`${API_URL}/events/${id}`, {
        method: "DELETE"
      });

      const data = await res.json();
      alert(data.message);

      loadEvents();
    } catch (error) {
      alert("Delete failed. Backend server error.");
    }
  }
});

loadEvents();