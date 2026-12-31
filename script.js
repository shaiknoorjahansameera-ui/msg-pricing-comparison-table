
// Pricing plan details
const plans = [
    { name: "Free", price: "$0", button: "Get Started" },
    { name: "Basic", price: "$19", button: "Choose Plan" },
    { name: "Pro", price: "$49", button: "Choose Plan" },
    { name: "Enterprise", price: "$99", button: "Choose Plan" }
];

// Feature details
const features = [
    { group: "Core", name: "Storage", info: "Amount of storage available.", values: ["2 GB", "10 GB", "50 GB", "Unlimited"] },
    { group: "Core", name: "Projects", info: "Number of projects you can create.", values: ["1", "5", "Unlimited", "Unlimited"] },
    { group: "Core", name: "Users", info: "Number of users allowed.", values: ["1", "3", "10", "Unlimited"] },
    { group: "Core", name: "File Upload", info: "Upload files to your account.", values: [true, true, true, true] },
    { group: "Core", name: "Analytics", info: "View reports about your account.", values: [false, true, true, true] },
    { group: "Core", name: "Custom Dashboard", info: "Create a dashboard based on your needs.", values: [false, false, true, true] },
    { group: "Core", name: "API Access", info: "Connect with other applications.", values: [false, false, true, true] },

    { group: "Collaboration", name: "Team Members", info: "Invite team members to work together.", values: ["1", "3", "10", "Unlimited"] },
    { group: "Collaboration", name: "Shared Projects", info: "Share projects with your team.", values: [false, true, true, true] },
    { group: "Collaboration", name: "Comments", info: "Add comments to projects.", values: [false, true, true, true] },
    { group: "Collaboration", name: "File Sharing", info: "Share files with team members.", values: [false, true, true, true] },
    { group: "Collaboration", name: "Team Chat", info: "Communicate with team members.", values: [false, false, true, true] },
    { group: "Collaboration", name: "Task Management", info: "Create and manage team tasks.", values: [false, false, true, true] },

    { group: "Security", name: "Data Encryption", info: "Protect stored data using encryption.", values: [true, true, true, true] },
    { group: "Security", name: "Two-Factor Authentication", info: "Add another step to account login.", values: [false, true, true, true] },
    { group: "Security", name: "Single Sign-On", info: "Use one login for multiple services.", values: [false, false, true, true] },
    { group: "Security", name: "Access Control", info: "Manage permissions for users.", values: [false, false, true, true] },
    { group: "Security", name: "Audit Logs", info: "View records of account activities.", values: [false, false, true, true] },
    { group: "Security", name: "Backups", info: "Keep copies of important data.", values: [false, true, true, true] },

    { group: "Support", name: "Email Support", info: "Get help through email.", values: [true, true, true, true] },
    { group: "Support", name: "Live Chat", info: "Talk to the support team online.", values: [false, true, true, true] },
    { group: "Support", name: "Priority Support", info: "Receive faster support.", values: [false, false, true, true] },
    { group: "Support", name: "Phone Support", info: "Get help over the phone.", values: [false, false, false, true] },
    { group: "Support", name: "Dedicated Manager", info: "Get a personal account manager.", values: [false, false, false, true] },
    { group: "Support", name: "Training", info: "Receive product training.", values: [false, false, true, true] }
];

// Get table section
const tableSection = document.getElementById("pricing-table");

// Create pricing table
function displayTable() {

    // Create mobile plan tabs
    let mobileTabs = document.createElement("div");
    mobileTabs.className = "mobile-tabs";

    plans.forEach((plan, index) => {
        let tab = document.createElement("button");

        tab.textContent = plan.name;
        tab.className = "plan-tab";

        if (index === 0) {
            tab.classList.add("active");
        }

        tab.dataset.plan = index;
        mobileTabs.appendChild(tab);
    });

    tableSection.appendChild(mobileTabs);

    // Create difference filter
    let filterLabel = document.createElement("label");
    filterLabel.className = "difference-filter";

    let filterCheckbox = document.createElement("input");
    filterCheckbox.type = "checkbox";
    filterCheckbox.id = "difference-filter";

    filterLabel.appendChild(filterCheckbox);
    filterLabel.appendChild(document.createTextNode(" Show only differences"));

    tableSection.appendChild(filterLabel);

    // Create table container
    let container = document.createElement("div");
    container.className = "table-container";

    // Create table
    let table = document.createElement("table");

    // Create table caption
    let caption = document.createElement("caption");
    caption.textContent = "Compare our pricing plans and features";
    table.appendChild(caption);

    // Create table heading
    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");

    let featureHeading = document.createElement("th");
    featureHeading.textContent = "Features";
    featureHeading.scope = "col";
    headerRow.appendChild(featureHeading);

    // Add plan headings
    plans.forEach((plan, index) => {
        let th = document.createElement("th");
        th.scope = "col";
        th.className = "plan-column";
        th.dataset.plan = index;

        if (index === 2) {
            th.classList.add("recommended");
        }

        th.innerHTML = `
            <div class="plan-name">${plan.name}</div>
            <div class="plan-price">${plan.price}</div>
            <button class="plan-button">${plan.button}</button>
        `;

        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Create table body
    let tbody = document.createElement("tbody");

    let groups = ["Core", "Collaboration", "Security", "Support"];

    groups.forEach(group => {

        let groupRow = document.createElement("tr");
        groupRow.className = "group-heading";

        let groupCell = document.createElement("td");
        groupCell.colSpan = 5;

        let groupButton = document.createElement("button");
        groupButton.className = "group-button";
        groupButton.textContent = "▼ " + group;
        groupButton.dataset.group = group;

        groupCell.appendChild(groupButton);
        groupRow.appendChild(groupCell);
        tbody.appendChild(groupRow);

        // Add features
        features.forEach(feature => {

            if (feature.group === group) {

                let row = document.createElement("tr");
                row.className = "feature-row";
                row.dataset.group = group;

                // Check whether all plan values are the same
                row.dataset.same = feature.values.every(
                    value => value === feature.values[0]
                );

                // Feature name and tooltip
                let nameCell = document.createElement("td");

                nameCell.innerHTML = `
                    ${feature.name}
                    <button class="info-button"
                    aria-label="More information about ${feature.name}">ⓘ</button>
                    <span class="tooltip" role="tooltip">${feature.info}</span>
                `;

                row.appendChild(nameCell);

                // Add plan values
                feature.values.forEach((value, index) => {

                    let cell = document.createElement("td");
                    cell.className = "plan-column";
                    cell.dataset.plan = index;

                    if (index === 2) {
                        cell.classList.add("recommended");
                    }

                    if (value === true) {
                        cell.textContent = "✓";
                    } else if (value === false) {
                        cell.textContent = "✗";
                    } else {
                        cell.textContent = value;
                    }

                    row.appendChild(cell);
                });

                tbody.appendChild(row);
            }
        });
    });

    table.appendChild(tbody);
    container.appendChild(table);
    tableSection.appendChild(container);
}

// Display table
displayTable();
// Show Free plan by default on mobile
tableSection.querySelectorAll(".plan-column").forEach(column => {
    if (column.dataset.plan === "0") {
        column.classList.add("selected");
    }
});

// Handle group collapse and expand
tableSection.addEventListener("click", function(event) {

    if (event.target.classList.contains("group-button")) {

        let group = event.target.dataset.group;

        let rows = tableSection.querySelectorAll(
            `.feature-row[data-group="${group}"]`
        );

        let isExpanded = event.target.dataset.expanded !== "false";

        rows.forEach(row => {
            row.hidden = isExpanded;
        });

        event.target.dataset.expanded = !isExpanded;
        event.target.textContent = (isExpanded ? "▶ " : "▼ ") + group;
    }

    // Handle mobile plan tabs
    if (event.target.classList.contains("plan-tab")) {

        let selectedPlan = event.target.dataset.plan;

        let tabs = tableSection.querySelectorAll(".plan-tab");

        tabs.forEach(tab => {
            tab.classList.remove("active");
        });

        event.target.classList.add("active");

        let columns = tableSection.querySelectorAll(".plan-column");

        columns.forEach(column => {
            column.classList.toggle(
                "selected",
                column.dataset.plan === selectedPlan
            );
        });
    }
});

// Show only different features
document.getElementById("difference-filter").addEventListener("change", function() {

    let rows = tableSection.querySelectorAll(".feature-row");

    rows.forEach(row => {

        if (this.checked && row.dataset.same === "true") {
            row.hidden = true;
        } else {
            row.hidden = false;
        }
    });
});
// Add shadow when the table header sticks
const tableHeader = tableSection.querySelector("thead");

window.addEventListener("scroll", function() {

    let tableTop = tableHeader.getBoundingClientRect().top;

    if (tableTop <= 0) {
        tableHeader.classList.add("stuck");
    } else {
        tableHeader.classList.remove("stuck");
    }
});
// Close tooltip when Escape key is pressed
// Close tooltip when Escape key is pressed
// Close tooltip when Escape key is pressed
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".tooltip").forEach(tooltip => {
            tooltip.classList.add("escape-hidden");
        });
    }
});

// Show tooltip again when mouse enters the info button
document.querySelectorAll(".info-button").forEach(button => {
    button.addEventListener("mouseenter", function() {
        const tooltip = button.nextElementSibling;

        if (tooltip) {
            tooltip.classList.remove("escape-hidden");
        }
    });
});