window.addEventListener('DOMContentLoaded', function() {
    axios.put('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/user-admin', {"email":email_to_be_used})
    .then(function(response) {
        console.log(response.data)
        return response.data;
    })
    .then(function(data) {
          document.getElementById('email').value = data.email;
      document.getElementById('credits').value = data.credits;
      document.getElementById('membership').value = data.membership;
      document.getElementById('expiryDate').value = data.membership_expiry_date;
      document.getElementById('profileVisibility').value = data['profile-visibility'];
      document.getElementById('status').value = data.status;
    })
    .catch(function(error) {
      console.error(error);
      alert('Error fetching profile data: ' + error.message);
    });
  
    document.getElementById('updateForm').addEventListener('submit', function(event) {
      event.preventDefault(); // Prevent form submission
  
      // Get form values
      var email = document.getElementById('email').value;
      var credits = document.getElementById('credits').value;
      var membership = document.getElementById('membership').value;
      var expiryDate = document.getElementById('expiryDate').value;
      var profileVisibility = document.getElementById('profileVisibility').value;
      let status = document.getElementById('status').value;
  
      // Create the payload object
      var payload = {
        email: email,
        updates: {
          credits: credits,
          membership: membership,
          membership_expiry_date: expiryDate,
          'profile-visibility': profileVisibility,
          status: status
        }
      };
  
      // Call the Lambda function
      fetch('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/user-admin', {
        method: 'POST',
        body: JSON.stringify(payload)
      })
      .then(function(response) {
        if (response.ok) {
          return response.text();
        } else {
          throw new Error('Error updating form: ' + response.statusText);
        }
      })
      .then(function(result) {
        console.log(result);
        alert('Form updated successfully');
      })
      .catch(function(error) {
        console.error(error);
        alert('Error updating form: ' + error.message);
      });
    });
  });
  