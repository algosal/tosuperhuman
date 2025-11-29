// function updateCredits() {
//     var email = document.getElementById('email').value;
//     let credits = document.getElementById('credits').value;

//     url_grant="https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/grantcredits"; 
//     // Make the Axios request to the Lambda function
//     axios.post(url_grant, { email: email, credits:credits })
//       .then(function(response) {
//         console.log(JSON.parse(response.data.body).updated_credits);
//           console.log(response);
//         document.getElementById('message').textContent = JSON.parse(response.data.body).message;
//         document.getElementById('updated-credits').textContent = JSON.parse(response.data.body).updated_credits;
//       })
//       .catch(function(error) {
//         var errorMessage = error.response.data.message || 'Error updating credits';
//         document.getElementById('message').textContent = errorMessage;
//         document.getElementById('updated-credits').textContent = '';
//       });
//   }