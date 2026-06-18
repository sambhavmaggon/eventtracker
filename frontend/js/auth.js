const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const forgotForm = document.getElementById("forgotForm");

const registerDob = document.getElementById("registerDob");
const registerAge = document.getElementById("registerAge");

const showForgot = document.getElementById("showForgot");
const backToLogin = document.getElementById("backToLogin");
const loginBox = document.getElementById("loginBox");
const forgotBox = document.getElementById("forgotBox");

function calculateAge(dob) {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

if (registerDob) {
  registerDob.addEventListener("change", () => {
    const age = calculateAge(registerDob.value);
    registerAge.value = age > 0 ? age : "";
  });
}

if (showForgot) {
  showForgot.addEventListener("click", (e) => {
    e.preventDefault();
    loginBox.style.display = "none";
    forgotBox.style.display = "block";
  });
}

if (backToLogin) {
  backToLogin.addEventListener("click", (e) => {
    e.preventDefault();
    forgotBox.style.display = "none";
    loginBox.style.display = "block";
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userData = {
      name: document.getElementById("registerName").value,
      email: document.getElementById("registerEmail").value,
      password: document.getElementById("registerPassword").value,
      dob: document.getElementById("registerDob").value,
      contact: document.getElementById("registerContact").value,
      gender: document.getElementById("registerGender").value,
      role: document.getElementById("registerRole").value
    };

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        window.location.href = "./login.html";
      }
    } catch (error) {
      alert("Backend server error. Please start backend.");
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const loginData = {
      email: document.getElementById("loginEmail").value,
      password: document.getElementById("loginPassword").value
    };

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert(`Welcome, ${data.user.name}`);
      window.location.href = "./index.html";
    } catch (error) {
      alert("Backend server error. Please start backend.");
    }
  });
}

if (forgotForm) {
  forgotForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const resetData = {
      email: document.getElementById("forgotEmail").value,
      newPassword,
      confirmPassword
    };

    try {
      const res = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(resetData)
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        forgotForm.reset();
        forgotBox.style.display = "none";
        loginBox.style.display = "block";
      }
    } catch (error) {
      alert("Backend server error. Please start backend.");
    }
  });
}