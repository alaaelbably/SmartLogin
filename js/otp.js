const baseUrl = "https://thetically-impressible-arla.ngrok-free.dev";
const otpInput = document.getElementById("otp");
const verifyBtn = document.getElementById("verifyBtn");
const resendBtn = document.getElementById("resendBtn");
const otpText = document.getElementById("otpText");

const email = localStorage.getItem("userEmail");
const purpose = localStorage.getItem("otpPurpose"); // "signup" or "reset"

if (!email || !purpose) {
    alert("No email or purpose found. Redirecting to login.");
    window.location.href = "index.html";
}

// Update text based on purpose
otpText.textContent = purpose === "reset" 
    ? "Enter the OTP sent to your email to reset your password"
    : "Enter the OTP sent to your email to activate your account";

verifyBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const otp = otpInput.value.trim();
    if (!otp) return alert("Please enter the OTP!");

    const endpoint = purpose === "reset" 
        ? `${baseUrl}/auth/verify-forget-code` 
        : `${baseUrl}/auth/confirm-email`;

    try {
        const response = await fetch(endpoint, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp }),
        });

        const result = await response.json();

        if (response.ok) {
            if (purpose === "reset") {
                alert("OTP verified! You can now reset your password.");
                localStorage.setItem("otpCode", otp); // save OTP for reset page
                window.location.href = "reset.html";
            } else {
                alert("Your account has been activated!");
                localStorage.removeItem("otpPurpose");
                localStorage.removeItem("userEmail");
                window.location.href = "index.html";
            }
        } else {
            alert(result.message || "Invalid OTP!");
        }
    } catch (err) {
        console.error(err);
        alert("Something went wrong. Try again later!");
    }
});

resendBtn.addEventListener("click", async () => {
    if (!email) return alert("No email found.");

    try {
        const response = await fetch(`${baseUrl}/auth/resend-otp`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        const result = await response.json();
        if (response.ok) alert("A new OTP has been sent to your email!");
        else alert(result.message || "Failed to resend OTP!");
    } catch (err) {
        console.error(err);
        alert("Something went wrong. Try again later!");
    }
});
