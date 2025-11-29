document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();
    wait_start();
    // Get the values from the form
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
  
    const waiting = document.getElementById('waiting');
    waiting.style.visibility = "visible"; 
    waiting.innerText="Trying to Log in";


    // Perform login validation
    my_res = login(username, password)
    console.log(my_res);
    
    // if ( true) {
    //     //do nothing
    //    // Replace with your desired logic
    //   // window.location.href ="../clusters/main/index.html"
    // } else {
    //   alert('Invalid username or password. Please try again.'); // Replace with your desired logic
    // }
  
    // Clear the form fields
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
  });
  

  const API_URL = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1';
const LOGIN_ENDPOINT = '/login';
const STORAGE_KEY = 'authToken';

// Function to handle user login
async function login(email, password) {
  const response = await fetch(`${API_URL}${LOGIN_ENDPOINT}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });


  if (response.ok) {
    wait_end();
    const data = await response.json();
    const authToken = JSON.parse(data.body).token;
    console.log(data);
    console.log(JSON.parse(data.body).user.firstName);
    let membership = JSON.parse(data.body);
    let membership_expiry_date = 'Mon Jun 19 2023';  
    // let currentDate = new Date();  // Current date
    const currentDate = new Date().toLocaleDateString();
    let membershipDate = new Date(membership_expiry_date);  // Membership date (replace with your actual membership date)
    const dateString = membershipDate;
    const date = new Date(dateString);
    const dateOnly = date.toLocaleDateString();

      if(data.statusCode == 200){
    // console.log(data);
    // console.log(JSON.parse(data.body).token);
  // console.log(currentDate);
  // console.log(membershipDate)

    // Save the token in session storage
    sessionStorage.setItem(STORAGE_KEY, authToken);
    sessionStorage.setItem('owner', email);

    let first = JSON.parse(data.body).user.firstName;
    let last = JSON.parse(data.body).user.lastName;
    
    sessionStorage.setItem('offeror-name', first.charAt(0).toUpperCase() + first.slice(1) + " " + last.charAt(0).toUpperCase() + last.slice(1));
if (currentDate > membershipDate) {
    console.log('Membership Expired');
    alert("Membership Expired");
    window.open("https://salmansaeed.us");
    // window.location.href = "../clusters/index.html"

    sessionStorage.setItem('membershipExpDate',membershipDate);
    sessionStorage.setItem('membership','expired');
} else if (currentDate < membershipDate) {
    console.log('Membership Active');
    sessionStorage.setItem('membership','active');
    // window.location.href = "../clusters/index.html"

} else {
  console.log('Membership is Expiring Soon');
}
 
    window.location.href = "../clusters/index.html"
    
    console.log('Login successful');
    }else {
      console.error('Login failed');
    const waiting = document.getElementById('waiting');
    waiting.style.visibility = "visible";
    waiting.innerText="Login Failed. Please try again";
    }
  } else {

    console.error('Login failed');
  }
}

// Function to check if the user is authenticated
function isAuthenticated() {
  const authToken = sessionStorage.getItem(STORAGE_KEY);
  return authToken !== null;
}

// Function to get the authentication token
function getAuthToken() {
  return sessionStorage.getItem(STORAGE_KEY);
}

// Function to clear the authentication token
function clearAuthToken() {
  sessionStorage.removeItem(STORAGE_KEY);
}

if (isAuthenticated()) {
  const authToken = getAuthToken();
  console.log('Authenticated. Token:', authToken);
} else {
  console.log('Not authenticated');
}

// // Later, in another Lambda function
// function verifyToken(token) {
//   // console.log("No Token yet",token)
// }

// const tokenToVerify = getAuthToken();
// verifyToken(tokenToVerify);
