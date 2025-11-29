// Sample array of report objects
let reports = [];
let owner = sessionStorage.getItem('owner');

if (!owner) {
    alert("Login Again Please");
    window.location.href="../../clusters/login";
}

axios.put('https://3dnpgsl6pk.execute-api.us-east-1.amazonaws.com/v1/getallreportsforanowner', {
    "owner": owner
}
)
    .then(data => reports = data.data.body)
    .then(()=>{populateGrid();});


// Function to create a report card element with the given data
function createReportCard(report) {
    
  const card = document.createElement("div");
    card.classList.add("report-card");
    card.onclick = function () {
        window.open("../../reports/index.html?report_uuid=" + report.uuid);
    }

  const innerCard = document.createElement("div");
    innerCard.classList.add(`report-refined`);
    innerCard.onclick = function () {
        //alert(report.uuid);
        window.open("../../reports/index.html?report_uuid=" + report.uuid);
    }

  card.appendChild(innerCard);

  const idElement = document.createElement("div");
  idElement.classList.add("report-id");
//   idElement.textContent = `${report.uuid}`;

  const nameElement = document.createElement("div");
  nameElement.classList.add("report-name");
  nameElement.textContent = report.vision;

  const dateElement = document.createElement("div");
  dateElement.classList.add("date-purchased");
  dateElement.textContent = `${report.datetime}`;

  card.appendChild(idElement);
  card.appendChild(dateElement);
  card.appendChild(nameElement);

  return card;
}

// Function to add report cards to the grid container
function populateGrid() {
  const gridContainer = document.getElementById("grid-container");

  // Loop through the reports array and create report cards
  reports.forEach((report) => {
    const card = createReportCard(report);
    gridContainer.appendChild(card);
  });
}

