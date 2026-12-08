// ==========================================
// STAFF DIRECTORY
// ==========================================

export async function initializeStaffDirectory() {

    // ==========================================
    // 1. STAFF DIRECTORY SELECTORS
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
    // 2. DISPLAY STAFF MEMBERS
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
            staffImage.alt = `Portrait of ${member.name}`;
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

            // Append Elements
            staffCard.appendChild(staffImage);
            staffCard.appendChild(staffName);
            staffCard.appendChild(staffPosition);
            staffCard.appendChild(staffDepartment);
            staffCard.appendChild(staffQualification);

            // View Profile Button
            const profileButton = document.createElement("button");

            profileButton.type = "button";
            profileButton.textContent = "View Profile";

            // Display Selected Staff Profile
            profileButton.addEventListener("click", () => {

                staffDialogTitle.textContent = member.name;

                staffDetails.innerHTML = `
                    <img src="${member.image}" alt="Portrait of ${member.name}" width="200" height="200">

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

            staffContainer.appendChild(staffCard);

        });

    }


    // ==========================================
    // 3. STAFF SEARCH AND DEPARTMENT FILTERING
    // ==========================================

    function filterStaff() {

        const searchTerm = staffSearch.value.toLowerCase();

        const selectedDepartment = departmentFilter.value;

        const filteredStaff = allStaff.filter(member => {

            const matchesSearch =
                member.name.toLowerCase().includes(searchTerm) ||
                member.position.toLowerCase().includes(searchTerm);

            const matchesDepartment =
                selectedDepartment === "all" ||
                member.department === selectedDepartment;

            return matchesSearch && matchesDepartment;

        });

        displayStaff(filteredStaff);

    }


    // ==========================================
    // 4. FETCH STAFF DATA
    // ==========================================

    try {

        const response = await fetch("data/staff.json");

        if (!response.ok) {

            throw new Error("Unable to load staff data.");

        }

        allStaff = await response.json();

        filterStaff();

    } catch (error) {

        console.error("Staff directory error:", error);

        staffContainer.textContent =
            "Staff information could not be loaded.";

    }


    // ==========================================
    // 5. STAFF EVENT LISTENERS
    // ==========================================

    staffSearch.addEventListener("input", filterStaff);

    departmentFilter.addEventListener("change", filterStaff);


    // ==========================================
    // 6. CLOSE STAFF PROFILE DIALOG
    // ==========================================

    if (closeDialog && staffDialog) {

        closeDialog.addEventListener("click", () => {

            staffDialog.close();

        });

    }

}