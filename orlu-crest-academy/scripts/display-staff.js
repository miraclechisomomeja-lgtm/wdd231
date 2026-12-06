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

