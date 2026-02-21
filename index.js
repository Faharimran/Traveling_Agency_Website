document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", function() {
        const isActive = this.classList.contains("active");

        // Remove 'active' from all cards
        document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));

        // If it was not active, activate it
        if (!isActive) {
            this.classList.add("active");
            document.body.classList.add("blur-background"); // Add blur effect to background
        } else {
            document.body.classList.remove("blur-background"); // Remove blur effect if deselected
        }
    });
});
