       document.getElementById("contactForm").addEventListener("submit", function(event) {
            event.preventDefault();
            validateForm();
        });

        function validateForm() {
            const email = document.getElementById("email").value;
            const confirmEmail = document.getElementById("confirmEmail").value;

            if (email !== confirmEmail) {
                alert("Email addresses do not match.");
                return;
            }


              // Validate form inputs
  if (!contactType || !fullName || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }

  // Validate email format
  if (!validateEmail(email)) {
    alert('Please enter a valid email address.');
    return;
  }

            submitForm();
        }

        function submitForm() {
            const form = document.getElementById("contactForm");
            const formData = new FormData(form);
            const contactData = Object.fromEntries(formData.entries());
            console.log(contactData)
            axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/compliments", contactData)
                .then(function(response) {
                    alert(response.data);
                    form.reset();
                })
                .catch(function(error) {
                    console.error(error);
                    alert("Error submitting the contact form. Please try again.");
                });
        }
    
// Email validation function
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
