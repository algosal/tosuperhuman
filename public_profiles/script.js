document.addEventListener('DOMContentLoaded', function() {
    // Load the profile details
    loadProfile();
  });
  
  async function loadProfile() {
    // Get the current URL search parameters
let urlParams = new URLSearchParams(window.location.search);

// Retrieve the value of the 'email' parameter
let email = urlParams.get('email');

// Log the email value
// console.log("this is email ",email);

    let profile= await axios.put("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/userprofile",{"email":email})
    .then(data=>{
        // console.log(JSON.parse(data.data.body)['profile-visibility']);
        if(JSON.parse(data.data.body)['profile-visibility']=='private'){
          window.location.href= "https://tosuperhuman.com/private";
        }
        return JSON.parse(data.data.body);
    })


    // Display the profile details
    var screenName = document.getElementById('screenName');
    let screen_name="No Info"
    if(profile['screen-name']){
        screen_name = profile['screen-name'];
    }
    screenName.textContent = screen_name;
    screenName.style.textTransform = "capitalize";
    
    var profilePicture = document.getElementById('profilePicture');
    profilePicture.style.backgroundImage = `url('${profile.picture_url}')`;
    
    var aboutMe = document.getElementById('aboutMe');
    aboutMe.textContent = profile['aboutme'];
    
    var location = document.getElementById('location');
    location.textContent = `Location: ${profile.location}`;
    
    var website = document.getElementById('website');
    website.innerHTML = `Website: <a href="${profile.website}">${profile.website}</a>`;
    
    var favoriteColor = document.getElementById('favoriteColor');
    favoriteColor.style.backgroundColor = profile['favoriteColor'];
    
    var profileVisibility = document.getElementById('profileVisibility');
    profileVisibility.textContent = `Profile Visibility: ${profile['profile-visibility']}`;
    
    // Check if the profile is private
    if (profile['profile-visibility'] === 'private') {
      // Hide all other profile details
      screenName.style.display = 'Private';
      aboutMe.style.display = 'this profile is private';
      location.style.display = 'none';
      website.style.display = 'none';
      favoriteColor.style.display = 'none';
    }
  }
  