// ==========================================
// 1. DISPLAY CURRENT YEAR
// ==========================================

const currentYear = new Date().getFullYear();

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = currentYear;
}


// ==========================================
// 2. MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector("#menu-button");
const primaryNav = document.querySelector("#primary-nav");

if (menuButton && primaryNav) {

    menuButton.addEventListener("click", () => {

        primaryNav.classList.toggle("show");

        const isExpanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", !isExpanded);

        menuButton.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );

    });

}


// ==========================================
// 3. STAFF DIRECTORY SELECTORS
// ==========================================

const staffContainer = document.querySelector("#staff-container");
const staffSearch = document.querySelector("#staff-search");
const departmentFilter = document.querySelector("#department-filter");

const staffDialog = document.querySelector("#staff-dialog");
const closeDialog = document.querySelector("#close-dialog");
const staffDetails = document.querySelector("#staff-details");
const staffDialogTitle = document.querySelector("#staff-dialog-title");

let allStaff = [];


// ==========================================
// 4. DISPLAY STAFF MEMBERS
// ==========================================

function displayStaff(staffMembers) {

    staffContainer.innerHTML = "";

    if (staffMembers.length === 0) {

        staffContainer.textContent = "No staff members found.";

        return;

    }

    staffMembers.forEach(member => {

        const staffCard = document.createElement("article");

        // Staff Image
        const staffImage = document.createElement("img");

        staffImage.src = member.image;
        staffImage.alt = member.name;
        staffImage.width = 200;
        staffImage.height = 200;
        staffImage.loading = "lazy";

        // Staff Name
        const staffName = document.createElement("h3");

        staffName.textContent = member.name;

        // Staff Position
        const staffPosition = document.createElement("p");

        staffPosition.textContent = member.position;

        // Staff Department
        const staffDepartment = document.createElement("p");

        staffDepartment.textContent = member.department;

        // Staff Qualification
        const staffQualification = document.createElement("p");

        staffQualification.textContent = member.qualification;

        // Append Elements to Staff Card
        staffCard.appendChild(staffImage);
        staffCard.appendChild(staffName);
        staffCard.appendChild(staffPosition);
        staffCard.appendChild(staffDepartment);
        staffCard.appendChild(staffQualification);

        // View Profile Button
        const profileButton = document.createElement("button");

        profileButton.type = "button";
        profileButton.textContent = "View Profile";

        // DISPLAY SELECTED STAFF PROFILE
        profileButton.addEventListener("click", () => {

            staffDialogTitle.textContent = member.name;

            staffDetails.innerHTML = `
                <img src="${member.image}" alt="${member.name}" width="200" height="200">

                <p><strong>Experience:</strong> ${member.experience}</p>

                <p><strong>Specialization:</strong> ${member.specialization}</p>

                <p><strong>Biography:</strong> ${member.bio}</p>

                <h3>Skills</h3>
                <ul>
                    ${member.skills.map(skill => `<li>${skill}</li>`).join("")}
                </ul>

                <h3>Responsibilities</h3>
                <ul>
                    ${member.responsibilities.map(task => `<li>${task}</li>`).join("")}
                </ul>
            `;

            staffDialog.showModal();

        });

        staffCard.appendChild(profileButton);

        // Append Staff Card to Container
        staffContainer.appendChild(staffCard);

    });

}


// ==========================================
// 5. STAFF SEARCH AND DEPARTMENT FILTERING
// ==========================================

function filterStaff() {

    const searchTerm = staffSearch.value.toLowerCase();

    const selectedDepartment = departmentFilter.value;

    const filteredStaff = allStaff.filter(member => {

        // Check Name and Position
        const matchesSearch =
            member.name.toLowerCase().includes(searchTerm) ||
            member.position.toLowerCase().includes(searchTerm);

        // Check Department
        const matchesDepartment =
            selectedDepartment === "all" ||
            member.department === selectedDepartment;

        // Both Conditions Must Match
        return matchesSearch && matchesDepartment;

    });

    displayStaff(filteredStaff);

}


// ==========================================
// 6. FETCH STAFF DATA
// ==========================================

if (staffContainer) {

    fetch("data/staff.json")

        .then(response => {

            if (!response.ok) {

                throw new Error("Unable to load staff data.");

            }

            return response.json();

        })

        .then(staff => {

            allStaff = staff;

            filterStaff();

        })

        .catch(error => {

            console.error("Staff directory error:", error);

            staffContainer.textContent =
                "Staff information could not be loaded.";

        });

}


// ==========================================
// 7. STAFF EVENT LISTENERS
// ==========================================

// SEARCH EVENT LISTENER

if (staffSearch) {

    staffSearch.addEventListener("input", filterStaff);

}


// DEPARTMENT FILTER EVENT LISTENER

if (departmentFilter) {

    departmentFilter.addEventListener("change", filterStaff);

}


// CLOSE STAFF PROFILE DIALOG

if (closeDialog && staffDialog) {

    closeDialog.addEventListener("click", () => {

        staffDialog.close();

    });

}


// ==========================================
// 8. FAQ ACCORDION
// ==========================================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.parentElement.nextElementSibling;

        const isExpanded =
            question.getAttribute("aria-expanded") === "true";

        question.setAttribute("aria-expanded", !isExpanded);

        answer.hidden = isExpanded;

    });

});


// ==========================================
// 9. ADMISSION APPLICATION FORM
// ==========================================

const applicationForm = document.querySelector("#application-form");

if (applicationForm) {

    applicationForm.addEventListener("submit", (event) => {

        // PREVENT DEFAULT FORM SUBMISSION
        event.preventDefault();

        // COLLECT FORM INFORMATION
        const formData = new FormData(applicationForm);

        const applicationData = Object.fromEntries(formData.entries());

        // SAVE APPLICATION IN LOCAL STORAGE
        localStorage.setItem(
            "ocaApplication",
            JSON.stringify(applicationData)
        );

        // REDIRECT TO APPLICATION SUMMARY
        window.location.href = "application.html";

    });

}


// ==========================================
// 10. APPLICATION SUMMARY
// ==========================================

const applicationDetails = document.querySelector("#application-details");

if (applicationDetails) {

    // RETRIEVE SAVED APPLICATION
    const savedApplication = localStorage.getItem("ocaApplication");

    if (savedApplication) {

        const applicationData = JSON.parse(savedApplication);

        // CLEAR PLACEHOLDER CONTENT
        applicationDetails.innerHTML = "";

        // DISPLAY APPLICATION INFORMATION
        Object.entries(applicationData).forEach(([key, value]) => {

            const detail = document.createElement("p");

            const label = document.createElement("strong");

            label.textContent = key + ": ";

            detail.appendChild(label);

            detail.appendChild(document.createTextNode(value));

            applicationDetails.appendChild(detail);

        });

    }

}




// ==========================================
// 11. DYNAMIC SCHOOL ANNOUNCEMENTS
// ==========================================

const announcementList = document.querySelector(".announcement-list");

if (announcementList) {

    fetch("data/announcements.json")

        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to load announcements.");
            }

            return response.json();

        })

        .then(announcements => {

            announcementList.innerHTML = "";

            // DISPLAY EACH ANNOUNCEMENT
            announcements.forEach(announcement => {

                const article = document.createElement("article");
                article.classList.add("announcement");

                const title = document.createElement("h3");
                title.textContent = announcement.title;

                const description = document.createElement("p");
                description.textContent = announcement.description;

                article.appendChild(title);
                article.appendChild(description);

                // ADD LINK IF AVAILABLE
                if (announcement.link && announcement.linkText) {

                    const link = document.createElement("a");

                    link.href = announcement.link;
                    link.textContent = announcement.linkText;

                    article.appendChild(link);

                }

                announcementList.appendChild(article);

            });

        })

        .catch(error => {

            console.error("Announcement error:", error);

            announcementList.textContent =
                "Announcements could not be loaded at this time.";

        });

}






// CALENDAR ELEMENTS
const calendarMonth = document.querySelector("#calendar-month");
const calendarDays = document.querySelector("#calendar-days");
const calendarDetails = document.querySelector("#calendar-event-details");

const prevMonthButton = document.querySelector("#prev-month");
const nextMonthButton = document.querySelector("#next-month");

// CALENDAR DATA
let displayedDate = new Date();
let calendarEvents = [];