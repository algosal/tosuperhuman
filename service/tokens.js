const STORAGE_KEY = 'authToken';

if (isAuthenticated()) {
    const authToken = getAuthToken();
    verifyToken(authToken);
    } else {
    console.log('Not authenticated');
    window.location.href="https://tosuperhuman.com/brain/login/index.html";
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
sessionStorage.clear();
window.location.href="https://tosuperhuman.com/brain/login/index.html";
}


// Later, in another Lambda function
async function verifyToken(token) {
  let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/verification";

  return await axios.put(url,JSON.stringify({token})).then((data)=>{
  // console.log(data);
  let owner='';
  if(data.data.statusCode == 200){
   owner = JSON.parse(data.data.body).email;
   return {'valid-token':true, 'email':owner} ;
  }else{
    alert('Your Verification Token Has EXPIRED. Log in Again');
    clearAuthToken();
    window.location.href="https://tosuperhuman.com/brain/login/index.html";
    return false;
  }
}).catch(e=>console.log(e))

}

