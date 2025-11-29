document.addEventListener('DOMContentLoaded', function() {
    // Load the profile details on form submission
    var form = document.getElementById('emailForm');
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      var email = document.getElementById('email').value;
      loadProfile(email);
    });
  });
  
  async function loadProfile(email) {
    try {
        let profile= await axios.put("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/userprofile",{"email":email})
        .then(data=>{
            console.log(data.data.body)
            return JSON.parse(data.data.body);
        })
    
  
      // Display the profile details
      var screenName = document.getElementById('screenName');
      screenName.textContent = profile['screen-name'];
  
      var profilePicture = document.getElementById('profilePicture');
      profilePicture.style.backgroundImage = `url('${profile.picture_url}')`;
  
      var aboutMe = document.getElementById('aboutMe');
      aboutMe.textContent = profile['aboutme'];
  
      var location = document.getElementById('location');
      location.textContent = profile['location'];
  
      var website = document.getElementById('website');
      website.innerHTML = `<a href="${profile.website}">${profile.website}</a>`;
  
      var favoriteColor = document.getElementById('favoriteColor');
      favoriteColor.style.backgroundColor = profile['favoriteColor'];
  
      var profileVisibility = document.getElementById('profileVisibility');
      profileVisibility.textContent = profile['profile-visibility'];
  
      // Check if the profile is private
      if (profile['profile-visibility'] === 'private') {
        // Hide all other profile details
        aboutMe.parentNode.style.display = 'none';
        location.parentNode.style.display = 'none';
        website.parentNode.style.display = 'none';
        favoriteColor.parentNode.style.display = 'none';
      }
    } catch (error) {
      console.log('Error:', error);
    }
  }
  