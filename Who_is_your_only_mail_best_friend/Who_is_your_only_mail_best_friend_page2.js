// ============================================================
//  Best Friend Name Checker
//  - Submit button triggers the check
//  - "Shivam", "shivam", "SHIVAM", "Shivam Mishra", etc. → correct page
//  - Any other name → wrong page
//  - Empty input → gentle alert, no redirect
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
    // Grab the input field and the submit button
    const nameInput = document.querySelector('.Name input[type="text"]');
    const submitBtn = document.querySelector('.Name button');

    if (!nameInput || !submitBtn) return; // safety check

    // Trigger the check when the submit button is clicked
    submitBtn.addEventListener("click", function (event) {
        event.preventDefault();
        checkName();
    });

    function checkName() {
        let raw = nameInput.value;
        let trimmed = raw.trim();

        // If empty, show a friendly nudge and stop
        if (trimmed === "") {
            alert("Please enter a name first 🤭");
            nameInput.focus();
            return;
        }

        // Normalize for comparison
        let normalized = trimmed
            .toLowerCase()
            .replace(/\s+/g, " ")          // multiple spaces → single space
            .replace(/[^a-z\s]/g, "")      // strip anything that's not a-z or space
            .trim();

        // Accepted variations of your name
        const acceptedNames = [
            "shivam",
            "shivam mishra"
        ];

        // Check for a match
        if (acceptedNames.includes(normalized)) {
            window.location.href = "Who_is_your_only_mail_best_friend_page3.html";
        } else {
            window.location.href = "Who_is_your_only_mail_best_friend_pagesad.html";
        }
    }
});