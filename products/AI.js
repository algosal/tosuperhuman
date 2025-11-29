//problem product   

   document.getElementById("problem-form").addEventListener("submit", function(event) {
        event.preventDefault();

        // Retrieve form values
        var name = document.getElementById("name-input").value.trim();
        var phone = document.getElementById("phone-input").value.trim();
        var email = document.getElementById("email-input").value.trim();
        var time = document.getElementById("time-input").value.trim();
        var manifestor = document.getElementById("manifestor-input").value.trim();
        var problem = document.getElementById("problem-dialog-input").value.trim();

        // Validate email format
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Validate phone number format
        var phoneRegex = /^\d{10}$/; // Assumes a 10-digit phone number format
        if (!phoneRegex.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }

        // Check if any required field is empty
        if (!name || !phone || !email || !time || !manifestor || !problem) {
            alert("Please fill in all required fields.");
            return;
        }

        // Create an object with the form values
     let problem_obj= {
            name: name,
            phone: phone,
            email: email,
            time: time,
            manifestor: manifestor,
            problem: problem
        };

      final_product =    product_builder('analysis', problem_obj);
        // You can now use the 'formData' object to perform further actions, such as sending it to the server or processing it

        // Clear form inputs
        document.getElementById("name-input").value = "";
        document.getElementById("phone-input").value = "";
        document.getElementById("email-input").value = "";
        document.getElementById("time-input").value = "";
        document.getElementById("manifestor-input").value = "";
        document.getElementById("problem-dialog-input").value = "";

        // Close the dialog or perform any other desired action
        document.getElementById("problem-for-analysis").close();

        // return final_product;
    });


