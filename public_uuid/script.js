// Retrieve the UUID from the search parameters
const urlParams = new URLSearchParams(window.location.search);
let uuid = urlParams.get('uuid');

// Fetch vision details using Axios
// uuid = "35f7095a-616c-44b5-8fc4-90e4845bf5c1";
axios.put('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/marketing-visions', {
        "uuid": uuid 
})
.then(function (response) {
  // Handle successful response
  const vision = JSON.parse(response.data.body);
    console.log(response)
  // Update HTML with vision details
  document.getElementById('name').textContent = vision['final-name'];
  document.getElementById('value-proposition').textContent = vision['value-proposition'];
  document.getElementById('vision-image').src = vision['picture-url'];
})
.catch(function (error) {
  // Handle error
  console.error(error);
});
