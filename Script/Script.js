
    let firstSubmit = true;
    let captchaValue = "";

    const form = document.getElementById("myForm");
    const captchaSection = document.getElementById("captchaSection");
    const captchaText = document.getElementById("captchaText");
    const captchaInput = document.getElementById("captchaInput");

    function generateCaptcha() {
        captchaValue = Math.floor(1000 + Math.random() * 9000).toString();
        captchaText.textContent = "Captcha: " + captchaValue;
        captchaInput.value = "";
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // stop page reload

        if (firstSubmit) {
            // First submit
            captchaSection.classList.remove("hidden");
            generateCaptcha();
            firstSubmit = false;
        } else {
            // Second submit
            if (captchaInput.value.trim() === captchaValue) {
                alert("Submitted successfully");
            } else {
                alert("Invalid captcha");
                generateCaptcha();
            }
        }
    });
