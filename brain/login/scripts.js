document.getElementById('login-form').addEventListener('submit', function (event) {
  event.preventDefault();
  wait_start();
  // Get the values from the form
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  const waiting = document.getElementById('waiting');
  waiting.style.visibility = "visible";
  waiting.innerText = "Trying to Log in";


  // Perform login validation
  my_res = login(username, password)
  // console.log(my_res);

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
    // console.log(data);
    if (data.statusCode == '401') {
      waiting.innerText = "Login Failed. Invalid Credentials";
    }
    // console.log(JSON.parse(data.body).user.firstName);
    let user = JSON.parse(data.body).user;
    if (user.status == 'blocked') {
      window.location.href = "../../blocked";
    }
    // console.log("this is user",user)
    // sessionStorage.setItem('user',JSON.stringify(user));
    let membership_expiry_date = user.membership_expiry_date;
    // console.log("expiry date",membership_expiry_date);

    //////////////////written by AI
    const currentDate = new Date().toLocaleDateString();
    let membershipDate = new Date(membership_expiry_date); // Membership date (replace with your actual membership date)
    const dateString = membershipDate.toLocaleDateString();
    const date = new Date(dateString);
    const expiryDateOnly = date.toLocaleDateString();
    // console.log("this is the expirydateonly", expiryDateOnly);

    if (data.statusCode == 200) {
      // Save the token in session storage
      sessionStorage.setItem(STORAGE_KEY, authToken);
      sessionStorage.setItem('owner', email);
      activation_check(email).then(activation_check_returned => {
        // console.log(data)
        // console.log(activation_check_returned)
        if (activation_check_returned.statusCode == 409) {
          // alert(data.body); 
          const activation_msg = document.getElementById('activation-message');
          activation_msg.innerText = activation_check_returned.body;
          modalContainer.style.display = 'flex';
        } else {
          let first = JSON.parse(data.body).user.firstName;
          let last = JSON.parse(data.body).user.lastName;

          sessionStorage.setItem('offeror-name', first.charAt(0).toUpperCase() + first.slice(1) + " " + last.charAt(0).toUpperCase() + last.slice(1));
          sessionStorage.setItem('userid', user.uuid);

          console.log(new Date(currentDate), new Date(expiryDateOnly))

          if (new Date(currentDate) > new Date(expiryDateOnly)) {
            console.log('Membership Expired');
            alert("Membership Expired");
            window.open("../../products");
            sessionStorage.setItem('membershipExpDate', membershipDate);
            sessionStorage.setItem('membership', 'expired');
          } else if (new Date(currentDate) < new Date(expiryDateOnly)) {
            console.log('Membership Active');
            sessionStorage.setItem('membershipExpDate', membershipDate);
            sessionStorage.setItem('membership', 'active');
          } else {
            console.log('Membership is Expiring soon');
            sessionStorage.setItem('membership', 'active');
          }


          ///////////////////////////////////////////////////////////////////////////////control to go ahead
          window.location.href = "../clusters/index.html"
          console.log('Login successful');
        };
      });

    } else {
      console.error('Login failed');
      const waiting = document.getElementById('waiting');
      waiting.style.visibility = "visible";
    }
  } else {

    waiting.innerText = "Login Failed. Please try again";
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
  // console.log('Authenticated. Token:', authToken);
} else {
  console.log('Not authenticated');
}

// // Later, in another Lambda function
// function verifyToken(token) {
//   // console.log("No Token yet",token)
// }

// const tokenToVerify = getAuthToken();
// verifyToken(tokenToVerify);
const password_reset = document.getElementById('forgot');
password_reset.addEventListener('click', () => { window.open('../../password/index.html') });

const register = document.getElementById('register');
register.addEventListener('click', () => { window.open('../register/index.html') });

const docs = document.getElementById('docs');
docs.addEventListener('click', () => { window.open('../docs/index.html') });
