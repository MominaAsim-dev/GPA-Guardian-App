let allCourses = [];

function addCourse() {
    let name = document.getElementById("courseName").value;
    let marksInput = document.getElementById("marks");
    let marks = parseFloat(marksInput.value);
    let error = document.getElementById("errorMessage");

    // VALIDATION: Check if empty or wrong numbers
    if (name === "" || isNaN(marks) || marks < 0 || marks > 100) {
        error.style.display = "block";
        return;
    } else {
        error.style.display = "none";
    }

    // Convert marks to GPA points
    let points = (marks >= 80) ? 4.0 : (marks >= 70) ? 3.0 : (marks >= 60) ? 2.0 : 0.0;
    allCourses.push(points);

    // Update List UI
    let listDiv = document.getElementById("courseList");
    listDiv.innerHTML += `<p style="background:#f0fdfa; padding:5px; border-radius:5px; margin:5px 0; color:#333;">✅ ${name}: ${marks}%</p>`;

    // Show hidden buttons
    document.getElementById("calcBtn").style.display = "block";
    document.getElementById("line").style.display = "block";

    // Clear inputs
    document.getElementById("courseName").value = "";
    document.getElementById("marks").value = "";
}

function calculateFinalGPA() {
    let total = allCourses.reduce((a, b) => a + b, 0);
    let finalGPA = (total / allCourses.length).toFixed(2);

    document.getElementById("inputCard").style.display = "none";
    document.getElementById("resultCard").style.display = "block";
    document.getElementById("gpaDisplay").innerHTML = "Total GPA: <b>" + finalGPA + "</b>";

    let msg = document.getElementById("resultMessage");
    let emoji = document.getElementById("resultEmoji");
    if (finalGPA >= 3.0) {
        msg.innerHTML = "Perfect! 💕";
        emoji.innerHTML = "👑";
    } else {
        msg.innerHTML = "Just a little hard work more! 🧸";
        emoji.innerHTML = "📚";
    }
}

function toggleNightMode() {
    document.body.classList.toggle("dark-mode");
}

function goBack() { location.reload(); }