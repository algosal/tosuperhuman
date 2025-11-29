document.addEventListener('DOMContentLoaded', function() {
  // Load vision details based on the collected information
  var uuid = prompt('Enter the UUID:');
  loadVision(uuid);
});

document.getElementById('visionForm').addEventListener('submit', function(event) {
  event.preventDefault();

  // Get the input values
  var uuid = document.getElementById('uuidInput').value;
  var newStatus = document.getElementById('statusInput').value;

  // Update the status via Axios
  updateStatus(uuid, newStatus);
});

function loadVision(uuid) {
  // Make a GET request to retrieve the vision details
  axios.put("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/visionadmin",{"uuid":uuid})
    .then(function(response) {
      var vision = response.data;

      // Set the values in the form
      document.getElementById('uuidInput').value = vision.uuid;
      document.getElementById('dateInput').value = vision.date;
      document.getElementById('ownerInput').value = vision.owner;
      document.getElementById('pictureInput').value = vision.picture;
      document.getElementById('priceInput').value = vision.price;
      document.getElementById('statusInput').value = vision.status;
      document.getElementById('timestampInput').value = vision.timestamp;
      document.getElementById('typeInput').value = vision.type;
      document.getElementById('visionInput').value = vision.vision;
      document.getElementById('whyInput').value = vision.why;
    })
    .catch(function(error) {
      console.error(error);
      alert('Error loading vision details');
    });
}

function updateStatus(uuid, newStatus) {
  // Make a POST request to update the status
  axios.post('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/visionadmin', {
    uuid: uuid,
    status: newStatus
  })
    .then(function(response) {
      console.log(response.data);
      alert('Status updated successfully');
    })
    .catch(function(error) {
      console.error(error);
      alert('Error updating status');
    });
}
