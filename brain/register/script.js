const form = document.getElementById('registrationForm');
document.getElementById("register-btn").disabled=true;

form.addEventListener('submit', function (event) {
  event.preventDefault(); // Prevent form submission

  // Get form inputs
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const dateOfBirth = document.getElementById('dateOfBirth').value;
  const gender = document.getElementById('gender').value;
  const favoriteColor = document.getElementById('favoriteColor').value;
  const phoneNumber = document.getElementById('phoneNumber').value;
  const password = document.getElementById('password').value;

  // Create form data object
  const formData = {
    firstName,
    lastName,
    email,
    dateOfBirth,
    gender,
    favoriteColor,
    phoneNumber,
    password,
  };

  // Validate form inputs
  if (validateForm(formData)) {
    wait_start();
    // Form inputs are valid
    console.log('Form data:', formData);
    // Submit form or perform further actions
    let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/register";
    axios.post(url,formData).then(data=>{
      // console.log(data.data.statusCode);

      if(data.data.statusCode == 200){
        alert("registered successfully");
        window.location.href = "../login/index.html"
      }else{
        alert("username already exists"); 
      }
      wait_end();
    }); 
  }
});

function validateForm(formData) {
    // Perform validation logic here
    // You can check each input value using conditional statements
    // Return true if form inputs are valid, false otherwise
    // Here's an example of validating the email format using a regular expression
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Invalid email format');
      return false;
    }
  
    // Validate phone number using a regular expression
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      alert('Invalid phone number format');
      return false;
    }

     // Validate password strength
  // Here's an example of requiring a password to have at least 8 characters, including at least one uppercase letter, one lowercase letter, and one digit
  const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  if (!passwordRegex.test(formData.password)) {
    alert('Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one digit');
    return false;
  }

  
    // Add more validation logic as needed
  
    return true;
  }
  

  function toggleRegisterButton() {
    var confirmCheckbox = document.getElementById("confirm-checkbox");
    var registerBtn = document.getElementById("register-btn");
    var acceptanceText = document.getElementById("acceptance-text");
  
    if (confirmCheckbox.checked) {
      registerBtn.disabled = false;
      acceptanceText.style.color = "black"; // Reset text color to default
    } else {
      registerBtn.disabled = true;
      acceptanceText.style.color = "red";
    }
  }
  