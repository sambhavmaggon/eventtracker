const token = localStorage.getItem("token");
const savedUser = JSON.parse(localStorage.getItem("user"));

if (!token) {
  alert("Please login first to access this page.");
  window.location.href = "./login.html";
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  alert("Logged out successfully.");

  window.location.href = "./login.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const welcomeElements = document.querySelectorAll(".welcomeUser");

  welcomeElements.forEach((element) => {
    if (savedUser && savedUser.name) {
      element.textContent = `Welcome, ${savedUser.name}!`;
    }
  });

  const profileName = document.getElementById("profileName");
  const profileEmail = document.getElementById("profileEmail");
  const profileAge = document.getElementById("profileAge");
  const profileGender = document.getElementById("profileGender");
  const profileContact = document.getElementById("profileContact");

  if (savedUser) {
    if (profileName) profileName.textContent = savedUser.name || "-";

    if (profileEmail) profileEmail.textContent = savedUser.email || "-";

    if (profileAge) profileAge.textContent = savedUser.age || "-";

    if (profileGender) profileGender.textContent = savedUser.gender || "-";

    if (profileContact) profileContact.textContent = savedUser.contact || "-";
  }
});