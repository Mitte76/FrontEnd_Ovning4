const repairModal = document.getElementById("repairModal");
const confirmRepairButton = document.getElementById("confirm-repair");
const issueList = document.getElementById("issue-list");
const issueForm = document.getElementById("issue-form");
const showIssueFormButton = document.getElementById("show-issue-form");
const issueSpot = document.getElementById("issue-spot");
const issueDetails = document.getElementById("issue-details");
const issueCount = document.getElementById("issue-count");
const issueBadge = document.getElementById("issue-badge");
const noIssues = document.getElementById("no-issues");
const statusMessage = document.getElementById("status-message");
const repairDescription = document.getElementById("repairModalDescription");

let selectedIssue = null;
let repairConfirmed = false;

function updateIssueSummary() {
    const issues = issueList.querySelectorAll(".issue-item");
    const spots = new Set(Array.from(issues, issue => issue.dataset.spotNumber));

    issueCount.textContent = `${spots.size} st`;
    issueBadge.textContent = spots.size ? "Åtgärd krävs" : "Inga fel";
    issueBadge.classList.toggle("text-bg-danger", spots.size > 0);
    issueBadge.classList.toggle("text-bg-success", spots.size === 0);
    noIssues.hidden = issues.length > 0;
}

issueDetails.addEventListener("input", () => {
    issueDetails.setCustomValidity("");
});

issueForm.addEventListener("submit", event => {
    event.preventDefault();

    const description = issueDetails.value.trim();
    if (!description) {
        issueDetails.setCustomValidity("Beskriv felet innan du skickar felanmälan.");
        issueDetails.reportValidity();
        return;
    }

    const spot = String(Number(issueSpot.value));
    const issue = document.createElement("div");
    issue.className = "issue-item d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3";
    issue.dataset.spotNumber = spot;

    const text = document.createElement("p");
    text.className = "mb-0";
    const label = document.createElement("strong");
    label.textContent = `Ruta ${spot}:`;
    text.append(label, ` ${description}`);

    const button = document.createElement("button");
    button.className = "btn btn-danger flex-shrink-0";
    button.type = "button";
    button.dataset.bsToggle = "modal";
    button.dataset.bsTarget = "#repairModal";
    button.setAttribute("aria-label", `Markera som åtgärdad: felanmälan för ruta ${spot}`);
    button.textContent = "Markera som åtgärdad";

    issue.append(text, button);
    issueList.append(issue);
    updateIssueSummary();
    issueForm.reset();
    statusMessage.textContent = `Felanmälan för ruta ${spot} har lagts till.`;
    issueSpot.focus();
});

repairModal.addEventListener("show.bs.modal", event => {
    selectedIssue = event.relatedTarget.closest(".issue-item");
    repairConfirmed = false;
    repairDescription.textContent = `Vill du markera felanmälan för ruta ${selectedIssue.dataset.spotNumber} som åtgärdad?`;
});

confirmRepairButton.addEventListener("click", () => {
    repairConfirmed = true;
    bootstrap.Modal.getInstance(repairModal).hide();
});

repairModal.addEventListener("hidden.bs.modal", () => {
    if (repairConfirmed) {
        const spot = selectedIssue.dataset.spotNumber;
        selectedIssue.remove();
        updateIssueSummary();
        statusMessage.textContent = `Felanmälan för ruta ${spot} har markerats som åtgärdad.`;
        if (issueForm.classList.contains("show")) {
            issueSpot.focus();
        } else {
            showIssueFormButton.focus();
        }
    }

    selectedIssue = null;
    repairConfirmed = false;
});
