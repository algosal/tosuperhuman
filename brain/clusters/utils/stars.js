//Creating the Rating element

async function createRatingElement(element_id) {
    const starButton = document.createElement('div');
    starButton.classList.add('star-button');
    starButton.classList.add('color-white');
  
    // Create a new rating element dynamically
    var ratingElement = document.createElement('div');
    ratingElement.classList.add('ratings'); // Add the 'ratings' class to the element
  
    let initialRatingValue = Math.ceil(await getMyRatings(element_id));
  
    // Create the individual star elements
    for (var i = 5; i >= 1; i--) {
      var starInput = document.createElement('input');
      starInput.type = 'radio';
      starInput.id = 'star' +element_id+ '_' + i; // Use cluster['visions-uuid'] as part of the unique ID
      starInput.name = 'rating_' + element_id; // Use cluster['visions-uuid'] as part of the name
      starInput.value = i;
  
      var starLabel = document.createElement('label');
      starLabel.htmlFor = 'star' + element_id + '_' + i; // Useelement_idas part of the unique ID
      starLabel.textContent = ''; // Display the rating value
  
      ratingElement.appendChild(starInput);
      ratingElement.appendChild(starLabel);
  
      // Add event listener to the star input
      starInput.addEventListener('change', handleRatingChange.bind(null, starInput, element_id));
  
      // Check the initially selected radio button
      if (i === initialRatingValue) {
        starInput.checked = true;
      }
    }
  
    // Append the rating element to the star button
    starButton.appendChild(ratingElement);
  
    // Return the star button element
    return starButton;
  }
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
    // Function to handle rating change event
    function handleRatingChange(starInput, visionsUuid) {
    // console.log(visionsUuid)
  
      var selectedValue = starInput.value;
      // console.log('Selected rating: ' + selectedValue);
      // Update or perform actions based on the selected value
      let ratingsUrl = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/lockedratings';
      axios.post(ratingsUrl, {
        "visions-uuid": visionsUuid,
        "email": sessionStorage.getItem('owner'),
        "rating": selectedValue
      })
        .then(() => {
          // Handle success if needed
          // console.log("ran post")
        })
        .catch(error => {
          console.log("Error:", error);
          // Handle error if needed
        });
    }
  
  
  //getting initial ratings
    async function getMyRatings(visionsUuid) {
    // console.log(visionsUuid);
  
      let getRatingUrl = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/lockedratings';
      return await axios.put(getRatingUrl, { 'visions-uuid': visionsUuid })
      .then(data => {
        //   console.log(data.data.body.average_rating);
          // console.log("ran put")
          return data.data.body.average_rating;
        });
    }
  
  
  