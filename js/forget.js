const baseUrl = "https://thetically-impressible-arla.ngrok-free.dev";

document.getElementById("forgotForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    if (!email) return alert("Please enter your email!");

    try {
        const response = await fetch(`${baseUrl}/auth/forgot-password`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        const result = await response.json();

        if (response.ok) {
            localStorage.setItem("userEmail", email);
            localStorage.setItem("otpPurpose", "reset");

            alert("OTP sent to your email!");
            window.location.href = "otp.html";
        } else {
            alert(result.message || "Failed to send OTP!");
        }
    } catch (err) {
        console.error(err);
        alert("Something went wrong. Try again later!");
    }
});
