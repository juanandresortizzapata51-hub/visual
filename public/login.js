// Manejo del registro
if (document.querySelector("#registroForm")) {
  const form = document.querySelector("#registroForm");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    alert(data.message);
    if (data.success) window.location.href = "login.html";
  });
}

// Manejo del login
if (document.querySelector("#loginForm")) {
  const form = document.querySelector("#loginForm");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    alert(data.message);
    if (data.success) window.location.href = "bienvenido.html";
  });
}
