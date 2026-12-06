// ==========================================
//  DISPLAY CURRENT YEAR
// ==========================================

const currentYear = new Date().getFullYear();

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = currentYear;
}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const navButton = document.querySelector("#ham-btn");
const navLinks = document.querySelector("#nav-bar");

navButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    navButton.textContent = isOpen ? "✕" : "☰ MENU";
    navButton.setAttribute("aria-expanded", isOpen);
});


// ==========================================
//  FAQ ACCORDION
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
//  DYNAMIC SCHOOL ANNOUNCEMENTS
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



// ==========================================
//  DYNAMIC UPCOMING EVENTS
// ==========================================

const eventList = document.querySelector(".event-list");

if (eventList) {

    fetch("data/events.json")

        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to load events.");
            }

            return response.json();

        })

        .then(events => {

            eventList.innerHTML = "";

            // DISPLAY EACH ANNOUNCEMENT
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
                article.appendChild(date)


                eventList.appendChild(article);

            });

        })

        .catch(error => {

            console.error("Event error:", error);

            eventList.textContent =
                "Upcoming Events could not be loaded at this time.";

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

