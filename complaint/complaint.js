
document.getElementById("complaintForm").addEventListener("submit", function(event) {
  event.preventDefault();
  validateForm();
});
function validateForm() {
  const email = document.getElementById("complainantEmail").value;
  const confirmEmail = document.getElementById("confirmComplainantEmail").value;

  if (email !== confirmEmail) {
      alert("Email addresses do not match.");
      return;
  }

  submitForm();
}

function submitForm() {
  const form = document.getElementById("complaintForm");
  const formData = new FormData(form);
  const complaintData = Object.fromEntries(formData.entries());
  console.log(complaintData);
  complaintData.complaintOwner = sessionStorage.getItem('owner');
  const urlParams = new URLSearchParams(window.location.search);
  // Get the value of the "name" parameter
  const public_vision_uuid = urlParams.get('uuid');
  complaintData.complaintVisionId = public_vision_uuid;
  axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/complaints", complaintData)
      .then(function(response) {
          console.log(response.data);
          form.reset();
      })
      .catch(function(error) {
          console.error(error);
          alert("Error submitting the complaint form. Please try again.");
      });
}