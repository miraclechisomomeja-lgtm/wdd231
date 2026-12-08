// ==========================================
// 1. IMPORT STAFF DIRECTORY MODULE
// ==========================================

import { initializeStaffDirectory } from "./display-staff.js";


// ==========================================
// 2. DISPLAY CURRENT YEAR
// ==========================================

const currentYear = new Date().getFullYear();

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = currentYear;
}


// ==========================================
// 3. MOBILE NAVIGATION
// ==========================================

const navButton = document.querySelector("#ham-btn");
const navLinks = document.querySelector("#nav-bar");

if (navButton && navLinks) {

    navButton.addEventListener("click", () => {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        navButton.textContent = isOpen ? "✕" : "☰ MENU";

        navButton.setAttribute("aria-expanded", isOpen);

    });

}


// ==========================================
// 4. FAQ ACCORDION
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
// 5. INITIALIZE STAFF DIRECTORY
// ==========================================

const staffContainer = document.querySelector("#staff-container");

if (staffContainer) {

    initializeStaffDirectory();

}


// ==========================================
// 6. DYNAMIC SCHOOL ANNOUNCEMENTS
// ==========================================

async function loadAnnouncements() {

    const announcementList = document.querySelector(".announcement-list");

    if (!announcementList) {
        return;
    }

    try {

        const response = await fetch("data/announcements.json");

        if (!response.ok) {
            throw new Error("Unable to load announcements.");
        }

        const announcements = await response.json();

        announcementList.innerHTML = "";

        announcements.forEach(announcement => {

            const article = document.createElement("article");

            article.classList.add("announcement");

            const title = document.createElement("h3");

            title.textContent = announcement.title;

            const description = document.createElement("p");

            description.textContent = announcement.description;

            article.appendChild(title);

            article.appendChild(description);

            if (announcement.link && announcement.linkText) {

                const link = document.createElement("a");

                link.href = announcement.link;

                link.textContent = announcement.linkText;

                article.appendChild(link);

            }

            announcementList.appendChild(article);

        });

    } catch (error) {

        console.error("Announcement error:", error);

        announcementList.textContent =
            "Announcements could not be loaded at this time.";

    }

}

loadAnnouncements();


// ==========================================
// 7. DYNAMIC UPCOMING EVENTS
// ==========================================

async function loadEvents() {

    const eventList = document.querySelector(".event-list");

    if (!eventList) {
        return;
    }

    try {

        const response = await fetch("data/events.json");

        if (!response.ok) {
            throw new Error("Unable to load events.");
        }

        const events = await response.json();

        eventList.innerHTML = "";

        events.forEach(event => {

            const article = document.createElement("article");

            article.classList.add("event");

            const title = document.createElement("h3");

            title.textContent = event.title;

            const description = document.createElement("p");

            description.textContent = event.description;

            const date = document.createElement("p");

            date.textContent = `📅 Date: ${event.date}`;

            article.appendChild(title);

            article.appendChild(description);

            article.appendChild(date);

            eventList.appendChild(article);

        });

    } catch (error) {

        console.error("Event error:", error);

        eventList.textContent =
            "Upcoming Events could not be loaded at this time.";

    }

}

loadEvents();


// ==========================================
// 8. ADMISSION FORM SUBMISSION
// ==========================================

const applicationForm = document.querySelector("#application-form");

if (applicationForm) {

    applicationForm.addEventListener("submit", event => {

        event.preventDefault();

        // COLLECT FORM INFORMATION
        const formData = new FormData(applicationForm);

        const applicationData = Object.fromEntries(formData.entries());

        // SAVE APPLICATION TO LOCAL STORAGE
        localStorage.setItem(
            "ocaApplication",
            JSON.stringify(applicationData)
        );

        // CREATE URL PARAMETERS
        const searchParams = new URLSearchParams(formData);

        // REDIRECT TO APPLICATION SUMMARY
        window.location.href =
            `application.html?${searchParams.toString()}`;

    });

}


// ==========================================
// 9. APPLICATION SUMMARY USING URL PARAMETERS AND LOCAL STORAGE
// ==========================================

const applicationDetails = document.querySelector("#application-details");

if (applicationDetails) {

    const searchParams = new URLSearchParams(window.location.search);

    // RETRIEVE SAVED APPLICATION FROM LOCAL STORAGE
    const savedApplication = localStorage.getItem("ocaApplication");

    // USE SAVED INFORMATION IF URL PARAMETERS ARE EMPTY
    if (searchParams.size === 0 && savedApplication) {

        const storedData = JSON.parse(savedApplication);

        Object.entries(storedData).forEach(([key, value]) => {

            searchParams.append(key, value);

        });

    }

    applicationDetails.innerHTML = "";

    if (searchParams.size > 0) {

        const fieldLabels = {

            studentName: "Applicant's Full Name",

            dateOfBirth: "Date of Birth",

            gender: "Gender",

            classApplied: "Class Applying For",

            parentName: "Parent or Guardian Name",

            parentEmail: "Email Address",

            parentPhone: "Phone Number",

            homeAddress: "Home Address",

            previousSchool: "Previous School",

            additionalInformation: "Additional Information",

            declaration: "Declaration"

        };

        searchParams.forEach((value, key) => {

            const detail = document.createElement("p");

            const label = document.createElement("strong");

            label.textContent = `${fieldLabels[key] || key}: `;

            detail.appendChild(label);

            const displayValue =
                key === "declaration" ? "Agreed" : value;

            detail.appendChild(document.createTextNode(displayValue));

            applicationDetails.appendChild(detail);

        });

    } else {

        applicationDetails.textContent =
            "No application information was found. Please complete the admission form first.";

    }

}