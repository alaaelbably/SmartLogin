const form = document.getElementById("loginForm");
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    if (!email || !password) {
        alert("Please fill in all fields!");
        return;
    }

    const data = { email, password };
    try {
        const baseUrl = "https://thetically-impressible-arla.ngrok-free.dev/";
        const response = await fetch(`${baseUrl}auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        if (response.ok) {
            if (result.token) {
                localStorage.setItem("token", result.token);
            }
            window.location.href = "profile.html";
        } else {
            alert(result.message || "Invalid email or password!");
        }
    } catch (error) {
        console.error(error);
        alert("Something went wrong. Please try again later!");
    }
});
