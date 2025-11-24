document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("loginForm");
  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      email: e.target.email.value,
      password: e.target.password.value,
    };
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    alert(result.message);
  });
});
