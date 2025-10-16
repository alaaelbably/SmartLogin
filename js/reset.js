const baseUrl = "https://thetically-impressible-arla.ngrok-free.dev";
document.getElementById("resetForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const otp = document.getElementById("otp").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    if (!email || !otp || !password || !confirmPassword) {
        return alert("Please fill in all fields!");
    }
    if (password !== confirmPassword) {
        return alert("Passwords do not match!");
    }
    try {
        const response = await fetch(`${baseUrl}/auth/reset-password`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp, password, confirmPassword }),
        });

        const result = await response.json();

        if (response.ok) {
            alert("Password reset successful! Please log in again.");
            window.location.href = "index.html";
        } else {
            alert(result.message || "Failed to reset password!");
        }
    } catch (err) {
        console.error(err);
        alert("Something went wrong. Try again later!");
    }
});
