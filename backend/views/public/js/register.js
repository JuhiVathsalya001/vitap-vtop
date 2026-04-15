async function register(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    alert(data.message);

    if (data.message.includes("success")) {
      window.location.href = "/login";
    }

  } catch (err) {
    console.error(err);
    alert("Registration failed");
  }
}