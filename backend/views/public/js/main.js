function toggleDropdown(id) {
  const el = document.getElementById(id);
  el.style.display = el.style.display === "block" ? "none" : "block";
}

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


async function showPersonal(edit = false) {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await res.json();
  const p = data.personalInfo || {};

  const content = document.getElementById("main-content");


  if (!edit) {
    content.innerHTML = `
      <h2>Personal Info</h2>

      <button class="edit-btn" onclick="showPersonal(true)">Edit</button>

      <table border="1" cellpadding="10">
        <tr><th>Field</th><th>Value</th></tr>

        <tr><td>Name</td><td>${p.fullName || "-"}</td></tr>
        <tr><td>DOB</td><td>${p.dob ? new Date(p.dob).toLocaleDateString() : "-"}</td></tr>
        <tr><td>Phone</td><td>${p.phone || "-"}</td></tr>
        <tr><td>Address</td><td>${p.address || "-"}</td></tr>
      </table>
    `;
  }

  else {
    content.innerHTML = `
      <h2>Edit Personal Info</h2>

      <form id="personalForm">
        <input type="text" id="fullName" placeholder="Full Name" value="${p.fullName || ""}" /><br><br>

        <input type="date" id="dob" value="${p.dob ? p.dob.split("T")[0] : ""}" /><br><br>

        <input type="text" id="phone" placeholder="Phone" value="${p.phone || ""}" /><br><br>

        <input type="text" id="address" placeholder="Address" value="${p.address || ""}" /><br><br>

        <button type="submit">Save</button>
        <button type="button" onclick="showPersonal()">Cancel</button>
      </form>
    `;

    // 🔥 SAVE LOGIC
    document.getElementById("personalForm").onsubmit = async (e) => {
      e.preventDefault();

      const updatedData = {
        fullName: document.getElementById("fullName").value,
        dob: document.getElementById("dob").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
      };

      const res = await fetch("http://localhost:3000/api/auth/personal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      });

      const result = await res.json();
      alert(result.message);

      showPersonal(); // reload view
    };
  }
}



async function showStudent(edit = false) {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/profile", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const data = await res.json();
  const s = data.studentInfo || {};
  const content = document.getElementById("main-content");

  if (!edit) {
    content.innerHTML = `
      <h2>Student Info</h2>
      <button class="edit-btn" onclick="showStudent(true)">Edit</button>

      <table border="1" cellpadding="10">
        <tr><th>Field</th><th>Value</th></tr>
        <tr><td>Reg No</td><td>${s.regNo || "-"}</td></tr>
        <tr><td>Branch</td><td>${s.branch || "-"}</td></tr>
        <tr><td>Year</td><td>${s.year || "-"}</td></tr>
      </table>
    `;
  } else {
    content.innerHTML = `
      <h2>Edit Student Info</h2>

      <form id="studentForm">
        <input type="text" id="regNo" placeholder="Reg No" value="${s.regNo || ""}" /><br><br>
        <input type="text" id="branch" placeholder="Branch" value="${s.branch || ""}" /><br><br>
        <input type="number" id="year" placeholder="Year" value="${s.year || ""}" /><br><br>

        <button type="submit">Save</button>
        <button type="button" onclick="showStudent()">Cancel</button>
      </form>
    `;

    document.getElementById("studentForm").onsubmit = async (e) => {
      e.preventDefault();

      const updatedData = {
        regNo: document.getElementById("regNo").value,
        branch: document.getElementById("branch").value,
        year: document.getElementById("year").value
      };

      const res = await fetch("http://localhost:3000/api/auth/student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      });

      const result = await res.json();
      alert(result.message);
      showStudent();
    };
  }
}


async function showParent(edit = false) {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/profile", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const data = await res.json();
  const p = data.parentInfo || {};
  const content = document.getElementById("main-content");

  if (!edit) {
    content.innerHTML = `
      <h2>Parent Info</h2>
      <button class="edit-btn" onclick="showParent(true)">Edit</button>

      <table border="1" cellpadding="10">
        <tr><th>Field</th><th>Value</th></tr>
        <tr><td>Father</td><td>${p.fatherName || "-"}</td></tr>
        <tr><td>Mother</td><td>${p.motherName || "-"}</td></tr>
        <tr><td>Phone</td><td>${p.parentPhone || "-"}</td></tr>
      </table>
    `;
  } else {
    content.innerHTML = `
      <h2>Edit Parent Info</h2>

      <form id="parentForm">
        <input type="text" id="fatherName" placeholder="Father Name" value="${p.fatherName || ""}" /><br><br>
        <input type="text" id="motherName" placeholder="Mother Name" value="${p.motherName || ""}" /><br><br>
        <input type="text" id="parentPhone" placeholder="Phone" value="${p.parentPhone || ""}" /><br><br>

        <button type="submit">Save</button>
        <button type="button" onclick="showParent()">Cancel</button>
      </form>
    `;

    document.getElementById("parentForm").onsubmit = async (e) => {
      e.preventDefault();

      const updatedData = {
        fatherName: document.getElementById("fatherName").value,
        motherName: document.getElementById("motherName").value,
        parentPhone: document.getElementById("parentPhone").value
      };

      const res = await fetch("http://localhost:3000/api/auth/parent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      });

      const result = await res.json();
      alert(result.message);
      showParent();
    };
  }
}

function showUpload() {
  document.getElementById("main-content").innerHTML = `
    <h2>Upload Assignment</h2>

    <form id="uploadForm">
      <input type="file" id="file" required />
      <br><br>
      <button type="submit">Upload</button>
    </form>

    <p id="msg"></p>
  `;

  document.getElementById("uploadForm").onsubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const fileInput = document.getElementById("file");

    const formData = new FormData();
    formData.append("assignment", fileInput.files[0]);

    const res = await fetch("http://localhost:3000/api/auth/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    const data = await res.json();

    document.getElementById("msg").innerText = data.message;
  };
}

async function showCredentials(edit = false) {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/auth/credentials", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const data = await res.json();
  const c = data.credentials || {};
  const content = document.getElementById("main-content");

  if (!edit) {
    content.innerHTML = `
      <h2>Credentials</h2>
      <button class="edit-btn" onclick="showCredentials(true)">Edit</button>

      <table border="1" cellpadding="10">
      <tr><th></th><th></th></tr>
        <tr><td>WiFi ID</td><td>${c.wifiId || "-"}</td></tr>
        <tr><td>WiFi Password</td><td>${c.wifiPassword || "-"}</td></tr>
        <tr><td>Email</td><td>${c.collegeEmail || "-"}</td></tr>
      </table>
    `;
  } else {
    content.innerHTML = `
      <h2>Edit Credentials</h2>

      <form id="credForm">
        <input type="text" id="wifiId" placeholder="WiFi ID" value="${c.wifiId || ""}" /><br><br>
        <input type="text" id="wifiPassword" placeholder="WiFi Password" value="${c.wifiPassword || ""}" /><br><br>
        <input type="email" id="collegeEmail" placeholder="Email" value="${c.collegeEmail || ""}" /><br><br>

        <button type="submit">Save</button>
        <button type="button" class="cancel" onclick="showCredentials()">Cancel</button>
      </form>
    `;

    document.getElementById("credForm").onsubmit = async (e) => {
      e.preventDefault();

      const updatedData = {
        wifiId: document.getElementById("wifiId").value,
        wifiPassword: document.getElementById("wifiPassword").value,
        collegeEmail: document.getElementById("collegeEmail").value
      };

      const res = await fetch("http://localhost:3000/api/auth/credentials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
      });

      const result = await res.json();
      alert(result.message);
      showCredentials();
    };
  }
}

function showChangePassword() {
  const content = document.getElementById("main-content");

  content.innerHTML = `
    <h2>Change Password</h2>

    <form id="passForm">
      <input type="password" id="oldPassword" placeholder="Old Password" required /><br><br>
      <input type="password" id="newPassword" placeholder="New Password" required /><br><br>

      <button type="submit">Change</button>
    </form>
  `;

  document.getElementById("passForm").onsubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:3000/api/auth/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        oldPassword: document.getElementById("oldPassword").value,
        newPassword: document.getElementById("newPassword").value
      })
    });

    const data = await res.json();
    alert(data.message);
  };
}


loadData();
showPersonal(); 