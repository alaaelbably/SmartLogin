const form = document.getElementById("signupForm");
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fName = document.getElementById("fName").value.trim();
    const lName = document.getElementById("lName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const gender = document.getElementById("gender").value;
    const password = document.getElementById("password").value.trim();
    const cPassword = document.getElementById("cPassword").value.trim();
    const fullName = `${fName} ${lName}`;
    if (password !== cPassword) {
        alert("Passwords do not match!");
        return;
    }
    const data = {
        fullName: fullName,
        email: email,
        password: password,
        confirmPassword: cPassword,
        phone: phone,
        gender: gender,
    };

    try {
        const baseUrl = "https://thetically-impressible-arla.ngrok-free.dev";
        const response = await fetch(`${baseUrl}/auth/signup/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        if (response.ok) {
            alert("OTP has been sent to your email!");
            localStorage.setItem("userEmail", email);
            window.location.href = "otp.html";
        } else {
            alert(result.message || "Signup failed!");
        }
    } catch (err) {
        console.error(err);
        alert("Something went wrong. Try again later!");
    }
});
