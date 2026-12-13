document.querySelectorAll("[data-local-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const password = form.querySelector("[name='password']");
        const confirmation = form.querySelector("[name='confirm-password']");
        const message = form.querySelector("[data-form-message]");

        if (password && confirmation && password.value !== confirmation.value) {
            confirmation.setCustomValidity("Passwords do not match.");
            confirmation.reportValidity();
            return;
        }

        if (confirmation) {
            confirmation.setCustomValidity("");
        }

        if (message) {
            message.textContent = form.dataset.message;
        }
    });
});

document.querySelectorAll("[data-local-form]").forEach((form) => {
    const password = form.querySelector("[name='password']");
    const confirmation = form.querySelector("[name='confirm-password']");

    if (password && confirmation) {
        const validatePasswords = () => {
            confirmation.setCustomValidity(
                confirmation.value && password.value !== confirmation.value
                    ? "Passwords do not match."
                    : ""
            );
        };

        password.addEventListener("input", validatePasswords);
        confirmation.addEventListener("input", validatePasswords);
    }
});
