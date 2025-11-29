
// Fetch vision details using Axios
// uuid = "35f7095a-616c-44b5-8fc4-90e4845bf5c1";
axios.put('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/marketing-visions', {
        "uuid": uuid 
})
.then(function (response) {
  // Handle successful response
  const vision = JSON.parse(response.data.body);
    console.log(response.data.statusCode);
    if(response.data.statusCode=="403"){
  document.getElementById('name').textContent = 'Problem';
  document.getElementById('value-proposition').textContent = 'This Vision is Blocked for some reason'; 
  document.getElementById('vision-image').style.visibility = "hidden";
  document.getElementById('reactions').style.visibility = 'hidden';
    }else{
    const profile_button = document.getElementById('profile-button');
    profile_button.addEventListener('click',()=>{window.open("https://tosuperhuman.com/public_profiles/index.html?email="+vision.owner)})
    const main_heading = document.getElementById('main-heading');
    main_heading.innerText = vision['offeror-name']// + "'s Vision";
    // Update HTML with vision details
  document.getElementById('name').textContent = vision['final-name'];
  document.getElementById('value-proposition').textContent = vision['value-proposition'];
  document.getElementById('vision-image').src = vision['picture-url'];
    }
})
.catch(function (error) {
  // Handle error
  console.error(error);
  
  document.getElementById('name').textContent = 'Problem. Expected Different URL';
  document.getElementById('value-proposition').textContent = 'Something Went Wrong Here. May be you did not enter the right web address!'; 
  document.getElementById('vision-image').style.visibility = "hidden";
  // document.getElementById('reactions').style.visibility = 'hidden';
});

const good = document.getElementById('good');
good.addEventListener('click',()=>{window.open("../../contact/index.html")});
const complaint = document.getElementById('complaint');
complaint.addEventListener('click',()=>{window.open("../../complaint/index.html?uuid=" + uuid )});
