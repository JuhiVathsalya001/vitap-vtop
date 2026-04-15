
async function login(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    console.log(data);

    if (data.success) {
      localStorage.setItem("token", data.token);

      // ✅ redirect after login
      window.location.href = "/main";
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error(error);
    alert("Server error");
  }
}
window.onload = () => {
  const token = localStorage.getItem("token");
  if (token) {
    window.location.href = "/main";
  }
};