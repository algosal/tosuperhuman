const verification = document.getElementById('verification-message');
const mainHeading = document.getElementById('main-heading');
const urlParams = new URLSearchParams(window.location.search);
// Get the UUID parameter value from the URL
const uuid = urlParams.get('visionary');

let activation_url = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/activation';
axios.put(activation_url, { "uuid":uuid }).then((data) => {
    if(data.data.statusCode=='200'){
    verification.innerText = data.data.body;
    mainHeading.innerText = 'Activated'
}
if(data.data.statusCode=='400'){
    verification.innerText = data.data.body + "\n Contact Us for Questions";
    mainHeading.innerText = 'Not Found'
}

if(data.data.statusCode=='500'){
    verification.innerText = 'Something Went Wrong'
    mainHeading.innerText = 'Not Activated'
    }
    console.log(data)
}).catch(e=>{console.log(e);

    verification.innerText = 'Some Unknown Eroor'
    mainHeading.innerText = 'Not Activated'
})
