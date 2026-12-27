
function showMessage() {
    alert("welcome to my website!");
}

// Load Projects
fetch("/api/projects")
    .then(response => response.json())
    .then(projects => {
        const projectList = document.getElementById("projects-list");

        projectList.innerHTML = "";

        projects.forEach(project => {
            projectList.innerHTML += `
                <div class="project-card">
                    <h3>${project.name}</h3>
                    <p>Technology: ${project.technology}</p>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Error loading projects:", error);
    });

// Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    fetch("/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email,
            message: message
        })
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message || data.error);
        if (data.message) {
            contactForm.reset();
        }
    })
    .catch(error => {
        console.log("Contact form error:", error);
        alert("Something went wrong. Please try again.");
    });
});
