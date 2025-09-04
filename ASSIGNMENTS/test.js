function toggleColor() {
      const body = document.body;
      const button = document.getElementById("colorToggleBtn");

      // Toggle the dark class
      body.classList.toggle("dark");

      // Update button text
      if (body.classList.contains("dark")) {
        button.textContent = "Light Mode";
      } else {
        button.textContent = "Dark Mode";
      }
    }