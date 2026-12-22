
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#instituteEnquiry");

    if (!form) return;

    const institute = form.dataset.institute;
    const courseSelect = form.querySelector("#course");
    const successMessage = form.querySelector("#formMessage");
    const mobileInput = form.querySelector("#mobile");

    mobileInput.addEventListener("input", () => {
        mobileInput.setCustomValidity(
            /^[6-9]\d{9}$/.test(mobileInput.value.trim())
                ? ""
                : "Enter a valid 10-digit mobile number."
        );
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const enquiry = {
            institute,
            studentName: form.querySelector("#studentName").value.trim(),
            email: form.querySelector("#email").value.trim(),
            mobile: mobileInput.value.trim(),
            course: courseSelect.value
        };

        successMessage.textContent =
            "Thank you, " + enquiry.studentName +
            "! Your enquiry is ready. Our admissions team will connect with you.";

        successMessage.classList.add("show");

        console.log("New enquiry:", enquiry);

        form.reset();
        mobileInput.setCustomValidity("");
    });
});
