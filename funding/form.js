document.getElementById("application-form").addEventListener("submit", function(event) {
    event.preventDefault();
  
    if (validateForm()) {
      var formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        vision: document.getElementById("vision").value,
        goals: document.getElementById("goals").value,
        targetMarket: document.getElementById("target-market").value,
        competitiveAdvantage: document.getElementById("competitive-advantage").value,
        fundingAmount: document.getElementById("funding-amount").value,
        uploadedDocuments: document.getElementById("uploaded-documents").files,
        website: document.getElementById("website").value,
        youtubeLink: document.getElementById("youtube-link").value,
        socialMediaLink: document.getElementById("social-media-link").value,
        valueProposition: document.getElementById("value-proposition").value,
        ranReports: document.getElementById("ran-reports").value,
        currentIncome: document.getElementById("current-income").value,
        expectedIncome: document.getElementById("expected-income").value
      };
  
      // Add UUID from URL parameters
      var urlParams = new URLSearchParams(window.location.search);
      var uuid = urlParams.get("uuid");
      formData.uuid = uuid;
  
      submitForm(formData);
    }
  });
  
  function validateForm() {
    var isValid = true;
  
    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var phoneInput = document.getElementById("phone");
    // Add validation for other fields
  
    // Reset previous error styles
    nameInput.classList.remove("error");
    emailInput.classList.remove("error");
    phoneInput.classList.remove("error");
  
    // Validate name field
    if (nameInput.value.trim() === "") {
      nameInput.classList.add("error");
      isValid = false;
    }
  
    // Validate email field
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
      emailInput.classList.add("error");
      isValid = false;
    }
  
    // Validate phone number field
    var phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phoneInput.value)) {
      phoneInput.classList.add("error");
      isValid = false;
    }
  
    // Add validation for other fields
  
    return isValid;
  }
  
  function submitForm(formData) {
    // Use Axios to send the form data to the backend
    axios.post("submit-application.php", formData)
      .then(function(response) {
        console.log(response);
        // Handle success response
      })
      .catch(function(error) {
        console.error(error);
        // Handle error response
      });
  }
  