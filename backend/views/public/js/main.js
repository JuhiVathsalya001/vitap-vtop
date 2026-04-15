function toggleDropdown(id) {
  const el = document.getElementById(id);
  el.style.display = el.style.display === "block" ? "none" : "block";
}

// 🔐 Load user (check token)
async function loadData() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/login";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/credentials", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) throw new Error();

    const data = await res.json();

    document.getElementById("username").innerText = data.username || "User";

  } catch (err) {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
}

// 🚪 Logout
function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login";
}




async function showCredentials() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/credentials", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await res.json();

  const content = document.getElementById("main-content");

  content.innerHTML = `
    <h2>Credentials</h2>

    <table border="1" cellpadding="10">
      <tr><th>Type</th><th>Value</th></tr>

      <tr>
        <td>Username</td>
        <td>${data.username || "-"}</td>
      </tr>

      <tr>
        <td>Email</td>
        <td>${data.email || "-"}</td>
      </tr>

      <tr>
        <td>WiFi ID</td>
        <td>${data.credentials?.wifiId || "-"}</td>
      </tr>

      <tr>
        <td>WiFi Password</td>
        <td>${data.credentials?.wifiPassword || "-"}</td>
      </tr>
    </table>
  `;
}




async function showPersonal() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await res.json();

  const p = data.personalInfo || {};

  document.getElementById("main-content").innerHTML = `
    <h2>Personal Info</h2>

    <table border="1" cellpadding="10">
      <tr><th>Field</th><th>Value</th></tr>

      <tr><td>Name</td><td>${p.fullName || "-"}</td></tr>
      <tr><td>DOB</td><td>${p.dob ? new Date(p.dob).toLocaleDateString() : "-"}</td></tr>
      <tr><td>Phone</td><td>${p.phone || "-"}</td></tr>
      <tr><td>Address</td><td>${p.address || "-"}</td></tr>
    </table>
  `;
}




async function showStudent() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await res.json();

  const s = data.studentInfo || {};

  document.getElementById("main-content").innerHTML = `
    <h2>Student Info</h2>

    <table border="1" cellpadding="10">
      <tr><th>Field</th><th>Value</th></tr>

      <tr><td>Reg No</td><td>${s.regNo || "-"}</td></tr>
      <tr><td>Branch</td><td>${s.branch || "-"}</td></tr>
      <tr><td>Year</td><td>${s.year || "-"}</td></tr>
    </table>
  `;
}


async function showParent() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await res.json();

  const p = data.parentInfo || {};

  document.getElementById("main-content").innerHTML = `
    <h2>Parent Info</h2>

    <table border="1" cellpadding="10">
      <tr><th>Field</th><th>Value</th></tr>

      <tr><td>Father</td><td>${p.fatherName || "-"}</td></tr>
      <tr><td>Mother</td><td>${p.motherName || "-"}</td></tr>
      <tr><td>Phone</td><td>${p.parentPhone || "-"}</td></tr>
    </table>
  `;
}

function showUpload() {
  document.getElementById("main-content").innerHTML = `
    <h2>Upload Assignment</h2>
    <p>Upload feature coming soon...</p>
  `;
}

function showChangePassword() {
  document.getElementById("main-content").innerHTML = `
    <h2>Change Password</h2>
    <p>Password change form coming soon...</p>
  `;
}


loadData();
showPersonal(); 