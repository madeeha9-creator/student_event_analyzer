// ======================
// YEAR SELECTION
// ======================

const yearSelect = document.getElementById("yearSelect");
const content = document.getElementById("content");
const homeContainer = document.getElementById("homeContainer");

yearSelect.addEventListener("change", function () {
    if (this.value === "2024-2025") {
        homeContainer.style.display = "none";
        showEventsPage();
    }
});

// ======================
// ADMIN LOGIN
// ======================

function adminLogin() {
    const adminId = document.getElementById("adminInput").value;

    if (adminId === "admin123") {
        homeContainer.style.display = "none";
        showAdminPanel();
    } else {
        alert("Wrong Admin ID");
    }
}

// ======================
// ADMIN PANEL
// ======================

function showAdminPanel() {
    content.innerHTML = `
        <div class="card">
            <h2>Register New Event</h2>
            <input type="text" id="eventName" placeholder="Event Name"><br><br>
            <input type="date" id="eventDate"><br><br>
            <select id="eventType">
                <option value="">Select Type</option>
                <option value="Intra">Intra</option>
                <option value="Inter">Inter</option>
            </select><br><br>
            <button onclick="addEvent()">Add Event</button>
            <button onclick="goHome()">Back</button>
        </div>
    `;
}

function addEvent() {
    const name = document.getElementById("eventName").value;
    const date = document.getElementById("eventDate").value;
    const type = document.getElementById("eventType").value;

    if (!name || !date || !type) {
        alert("Fill all fields");
        return;
    }

    events2024.push({
        id: events2024.length + 1,
        name: name,
        date: date,
        type: type
    });

    // Sort newest first
    events2024.sort((a, b) => new Date(b.date) - new Date(a.date));

    alert("Event Added Successfully");
    showEventsPage();
}

// ======================
// EVENTS PAGE
// ======================

function showEventsPage() {
    content.innerHTML = `
        <div class="card">
            <h2>Total Events: ${events2024.length}</h2>
            <table>
                <tr>
                    <th>S.No</th>
                    <th>Event Name</th>
                    <th>Date</th>
                </tr>
                ${events2024.map((event, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${event.name}</td>
                        <td>${event.date}</td>
                    </tr>
                `).join("")}
            </table>
            <br>
            <button onclick="showIntra()">Intra Events</button>
            <button onclick="showInter()">Inter Events</button>
            <button onclick="showClass()">Class</button>
            <button onclick="showStudent()">Student</button>
            <button onclick="goHome()">Home</button>
        </div>
    `;
}

// ======================
// INTRA EVENTS
// ======================

function showIntra() {
    const intraEvents = events2024.filter(e => e.type === "Intra");

    content.innerHTML = `
        <div class="card">
            <h2>Intra College Events</h2>
            <table>
                <tr>
                    <th>S.No</th>
                    <th>Event Name</th>
                    <th>Date</th>
                </tr>
                ${intraEvents.map((event, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${event.name}</td>
                        <td>${event.date}</td>
                    </tr>
                `).join("")}
            </table>
            <br>
            <button onclick="showClass()">Class</button>
            <button onclick="showStudent()">Student</button>
            <button onclick="showEventsPage()">Back</button>
        </div>
    `;
}

// ======================
// INTER EVENTS
// ======================

function showInter() {
    const interEvents = events2024.filter(e => e.type === "Inter");

    content.innerHTML = `
        <div class="card">
            <h2>Inter College Events</h2>
            <table>
                <tr>
                    <th>S.No</th>
                    <th>Event Name</th>
                    <th>Date</th>
                </tr>
                ${interEvents.map((event, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${event.name}</td>
                        <td>${event.date}</td>
                    </tr>
                `).join("")}
            </table>
            <br>
            <button onclick="showClass()">Class</button>
            <button onclick="showStudent()">Student</button>
            <button onclick="showEventsPage()">Back</button>
        </div>
    `;
}

// ======================
// CLASS VIEW
// ======================

function showClass() {
    content.innerHTML = `
        <div class="card">
            <h2>Class Participation</h2>
            <table>
                <tr>
                    <th>S.No</th>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Attended</th>
                    <th>Missed</th>
                </tr>
                ${students.map((student, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${student.roll}</td>
                        <td>${student.name}</td>
                        <td>${student.attended.length}</td>
                        <td>${events2024.length - student.attended.length}</td>
                    </tr>
                `).join("")}
            </table>
            <br>
            <button onclick="showEventsPage()">Back</button>
        </div>
    `;
}

// ======================
// STUDENT VIEW
// ======================

function showStudent() {
    content.innerHTML = `
        <div class="card">
            <h2>Search Student</h2>
            <input type="text" id="searchRoll" placeholder="Enter Roll No"><br><br>
            <button onclick="searchStudent()">Search</button>
            <button onclick="showEventsPage()">Back</button>
            <div id="studentResult"></div>
        </div>
    `;
}

function searchStudent() {
    const roll = document.getElementById("searchRoll").value;
    const student = students.find(s => s.roll === roll);
    const result = document.getElementById("studentResult");

    if (!student) {
        alert("Student Not Found");
        return;
    }

    const missedEvents = events2024
        .filter(e => !student.attended.includes(e.name));

    const intraTotal = events2024.filter(e => e.type === "Intra").length;
    const interTotal = events2024.filter(e => e.type === "Inter").length;

    const intraAttended = events2024.filter(e => 
        e.type === "Intra" && student.attended.includes(e.name)
    ).length;

    const interAttended = events2024.filter(e => 
        e.type === "Inter" && student.attended.includes(e.name)
    ).length;

    result.innerHTML = `
        <h3>${student.name}</h3>
        <p>Branch: ${student.branch} | Sem: ${student.sem}</p>

        <h3>Participated Events</h3>
        <table>
            <tr><th>S.No</th><th>Event Name</th><th>Date</th><th>Type</th></tr>
            ${student.attended.map((name, index) => {
                const event = events2024.find(e => e.name === name);
                return `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${name}</td>
                        <td>${event ? event.date : ""}</td>
                        <td>${event ? event.type : ""}</td>
                    </tr>
                `;
            }).join("")}
        </table>

        <h3>Missed Events</h3>
        <table>
            <tr><th>S.No</th><th>Event Name</th><th>Date</th><th>Type</th></tr>
            ${missedEvents.map((event, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${event.name}</td>
                    <td>${event.date}</td>
                    <td>${event.type}</td>
                </tr>
            `).join("")}
        </table>

        <h3>Participation Rate</h3>
        <table>
            <tr><th>Type</th><th>Attended</th><th>Total</th><th>%</th></tr>
            <tr>
                <td>Intra</td>
                <td>${intraAttended}</td>
                <td>${intraTotal}</td>
                <td>${((intraAttended / intraTotal) * 100).toFixed(1)}%</td>
            </tr>
            <tr>
                <td>Inter</td>
                <td>${interAttended}</td>
                <td>${interTotal}</td>
                <td>${((interAttended / interTotal) * 100).toFixed(1)}%</td>
            </tr>
        </table>
    `;
}

// ======================
// GO HOME
// ======================

function goHome() {
    content.innerHTML = "";
    homeContainer.style.display = "flex";
}