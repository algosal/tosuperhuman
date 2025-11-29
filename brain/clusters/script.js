class Cluster {
  constructor(uuid = "", owner = sessionStorage.getItem('authToken'), price = 0.00, why, vision, date, picture, type = "C", status = "") {
    this.uuid = uuid;
    this.owner = owner;
    this.price = price;
    this.why = why;
    this.vision = vision;
    this.date = date;
    this.picture = picture;
    this.type = type;
    this.status = status;
  }
}



const clusterForm = document.getElementById('cluster-form');
const clusterInfo = document.getElementById('cluster-info');
const clusterDialog = document.getElementById('cluster-dialog');
const openDialogBtn = document.getElementById('open-dialog-btn');


const to_share_dialog = document.getElementById('to-share-dialog');

const to_share_the_shared_dialog = document.getElementById('to-share-the-shared-dialog');

// Add event listener to the rating inputs
var ratingInputs = document.querySelectorAll('.ratings input');
let vision_internal_ratings = document.getElementById('vision-internal-ratings');
let rating ='';


      ratingInputs.forEach(function(input) {
        input.addEventListener('change', function() {
           rating = this.value;
          console.log('Selected rating: ' + rating);
          // You can perform additional actions here, such as sending the rating to a server.
          to_share_the_shared_dialog.close();
        });
      });    




const share_vision_button = document.getElementById('share-vision-button');


let cluster_to_be_shared = {};
let clusters = [];

clusterForm.addEventListener('submit', async function (event) {
  event.preventDefault();
  
  wait_start();

  const uuid = document.getElementById('uuid-input').value;
  // let owner = document.getElementById('owner-input').value;
  let owner = sessionStorage.getItem('owner');

  const price = document.getElementById('price-input').value;
  const why = document.getElementById('why-input').value;
  const vision = document.getElementById('vision-input').value;
  const date = document.getElementById('date-input').value;
  const pictureInput = document.getElementById('picture-input');
  let type = document.getElementById('type-input').value;

  // Convert the selected image to a base64-encoded string
  const picture = await readFileAsBase64(pictureInput.files[0]);
  const cluster = new Cluster(uuid, owner, price, why, vision, date, picture, type, "active");
  // clusters.push(cluster);

  // Save the cluster to the cloud
  await saveClusterToCloud(cluster);

  fetchClustersFromServer("active");

  // console.log(cluster)
  // renderClusters();

  clusterDialog.close();
  clusterForm.reset();
});

openDialogBtn.addEventListener('click', clusterDedicationModal);

function clusterDedicationModal() {
  clusterDialog.showModal();
  let type = document.getElementById('type-input');
  type.value = "Conscious"
}

share_vision_cancel_button = document.getElementById('share-vision-cancel-button');
share_vision_cancel_button.addEventListener('click',()=>to_share_dialog.close())



share_vision_button.addEventListener('click', () => {
  const writeYesRadio = document.getElementById('write-yes');
  const writeNoRadio = document.getElementById('write-no');
  const offereeInput = document.getElementById('offeree');


  let writePermission;
  if (writeYesRadio.checked) {
    writePermission = writeYesRadio.value;
  } else if (writeNoRadio.checked) {
    writePermission = writeNoRadio.value;
  } else {
    writePermission = null;
  }
  cluster_to_be_shared.permission = writePermission;


  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (regex.test(offereeInput.value)&&writePermission) {
    cluster_to_be_shared.offeree = offereeInput.value;
    cluster_to_be_shared.status = 'locked';
    to_share_dialog.close();
    // console.log(cluster_to_be_shared)



    //updated the status of the actual vision
    let conscious_twist_object = {
      "uuid": cluster_to_be_shared['visions-uuid'],
      "status": "locked"
    }
    axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusterstatuschange", conscious_twist_object);
    
    
    
    //call lambda here for the insert and email of the shared vision
    axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/share", cluster_to_be_shared).then(data=>{
      // console.log(data)
      alert("Visions Shared");
    });
    // console.log(cluster_to_be_shared);
  }
  else {
    alert("Enter a valid email and grant the permission or deny the permission to your friend to add Neurons to your Vision");
  }
  
  
  // Clear the input values
  cluster_to_be_shared = {}
  writeYesRadio.checked = false;
  writeNoRadio.checked = false;
  offereeInput.value = '';

  // fetchClustersFromServer("active"); //fetching active clusters    
})







function renderClusters() {
  clusterInfo.innerHTML = '';

  clusters.forEach(function (cluster, index) {
    const clusterContainer = document.createElement('div');
    clusterContainer.classList.add('cluster-container');

    const clusterPicture = document.createElement('img');
    clusterPicture.classList.add('cluster-picture');
    clusterPicture.onclick = () => { window.open("../neurons/index.html?nucleus_uuid=" + cluster.uuid) };

    if (cluster.picture) {
      clusterPicture.src = cluster.picture;
    } else {
      clusterPicture.src = "../../../assets/logo.svg";
    }
    clusterPicture.alt = 'Cluster Picture';

    const clusterContent = document.createElement('div');
    clusterContent.classList.add('cluster-content');

    const clusterVision = document.createElement('p');
    clusterVision.classList.add('cluster-vision');
    clusterVision.textContent = "vision: " + cluster.vision;
    // console.log(cluster.vision)
    clusterContent.append(clusterVision);

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('delete-button');
    deleteButton.innerHTML = '&#128465;'; // Unicode for recycle bin character

    deleteButton.addEventListener('click', function () {
      let cluster_to_be_deeted = clusters.splice(index, 1);
      console.log(cluster_to_be_deeted[0].uuid);
      changeStatusOfBaseVision(cluster_to_be_deeted[0].uuid, 'deleted');
      // delete_allShared_locked(cluster_to_be_deeted[0].uuid);
      // let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/delete";
      // let uuid_object = { uuid: cluster_to_be_deeted[0].uuid };
      // console.log(JSON.stringify(uuid_object))
      // axios.delete(url, { data: { uuid: cluster_to_be_deeted[0].uuid } }).then(data => console.log(data))
      renderClusters();
    });


    ////report button
    const reportButton = document.createElement('button');
    reportButton.classList.add('report-button');
    reportButton.innerHTML = '&#x1F4C4;'; // Unicode for report character
    reportButton.addEventListener('click',
    
    async function () {
    await checkcredits().then(credits => {
        console.log("this is data", credits);
        if (credits >= 1) {
            let userDecisionToBuyTheReport = prompt('You will be charged a non refundable fee of $7.99.' +
                'Please make sure that you have enough neurons stored in your artificial brain to carry on.' +
                'To Accept the responsibility write YES in All CAPS and press enter.\n');
            // console.log(userDecisionToBuyTheReport);
            if (userDecisionToBuyTheReport === "YES") {
                insertReportToTheReportTable(cluster).then(
                    (data) => {
                        if (data == 200) {
                            showDialogBox("Report Accomplished", "Your report should be found in the Reports. \n Press the button on the nav bar", "Close");
                        }
                        if (data == 400) {
                            showDialogBox("Report Error", "The Report Already Exists, Please Click the Report Button on the Navigation Panel", "Close");
                        }
                        if (data == 500) {
                            showDialogBox("Report Error", "SomethingWent Wrong", "Close");
                        }
                    }
                );
            } else {
                showDialogBox("Report Not Accomplished", "You were NOT Charged", "Close");
            }

        } else {
            alert("You Don't have enough Credits for this Sale, Sorry!.");
             window.open("https://tosuperhuman.com/products");
        }
    })
}

   
    
    );
    ////report button end



    const subconsciousButton = document.createElement('button');
    subconsciousButton.classList.add('subconscious-button');
    subconsciousButton.classList.add('color-white');
    subconsciousButton.innerHTML = "&#x1F46B"; //friend =&#x1F465;
    // subconsciousButton.innerHTML = "&#x1F4B2;"; //💲 character 

    subconsciousButton.addEventListener('click', function () {

      if (cluster.status == "active") {

        cluster_to_be_shared = {
          "visions-uuid": cluster.uuid,
          "offeror": sessionStorage.getItem('owner'),
          "offeree": "",
          "why": cluster.why,
          "vision": cluster.vision,
          "picture": cluster.picture,
          "offeror-name": sessionStorage.getItem('offeror-name'),
          "permission": "",
          "owner": cluster.owner
        }

        to_share_dialog.showModal();
      } else {
        alert("Cluster must be at Conscious Level to be Shared");
      }
    });

    // console.log(cluster.status)
    // console.log(cluster)
    const sendSubconsciousButton = document.createElement('button');
    sendSubconsciousButton.classList.add('sendSubconscious-button');
    let display_status_value = "";
    if (cluster.status == "active") {
      sendSubconsciousButton.innerHTML = '&#128164;'; // Unicode for subconscious character
      display_status_value = "subconscious";
    } else {
      sendSubconsciousButton.innerHTML = '💡'; // Unicode for report character
      display_status_value = "active";
    }


    let conscious_twist_object = {
      "uuid": cluster.uuid,
      "status": display_status_value
    }
    sendSubconsciousButton.addEventListener('click', function () {
      //checking active membership. Active membership and Active conscious clusters; a lttle confusing
      if (sessionStorage.getItem('membership') === "active") {
        axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusterstatuschange", conscious_twist_object);
        fetchClustersFromServer("active"); //fetching active clusters    
      } else {
        alert("You Must be a Manifestor to Use Subconscious");
        window.open("https://tosuperhuman.com/products");
      }
    });




    clusterContainer.appendChild(clusterContent);
    clusterContainer.appendChild(clusterPicture);
    clusterContainer.appendChild(deleteButton);
    clusterContainer.appendChild(reportButton);
    clusterContainer.appendChild(subconsciousButton);
    clusterContainer.appendChild(sendSubconsciousButton);
    clusterInfo.appendChild(clusterContainer);
  });



}

// Helper function to convert a File to a base64-encoded string
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result);
    };

    reader.onerror = (error) => {
      reject(error);
    };

    reader.readAsDataURL(file);
  });
}

// Helper function to save the cluster to the cloud
async function saveClusterToCloud(cluster) {
  const tokenToVerify = getAuthToken();
  verifyToken(tokenToVerify);

  const url = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusters'; // Replace with your server-side endpoint
  const headers = {
    'Content-Type': 'application/json',
  };
  const data = {
    uuid: cluster.uuid,
    owner: cluster.owner,
    price: cluster.price,
    why: cluster.why,
    vision: cluster.vision,
    date: cluster.date,
    picture: cluster.picture.split(',')[1],
    type: cluster.type,
    status: cluster.status,
  };
  // console.log(data)

  try {
    if (isAuthenticated()) {
      const response = await axios.post(url, JSON.stringify(data), { headers }).then(()=>wait_end());
      // console.log('Cluster saved successfully:', response.data);
    } else {
      alert("Token Expired")
    }
  } catch (error) {
    console.error('Error saving cluster:', error);
    alert("Token Expired");
    window.location.href = "../login/index.html";
  }
}

// Fetch all clusters from the server
async function fetchClustersFromServer(status) {
  // alert(status)
  // let url = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusters'; // Replace with your server-side endpoint
  let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusterbytatus";
  let owner = sessionStorage.getItem('owner');
  try {
    const response = await axios.put(url, {
      "owner": owner,
      "status": status
    });
    // console.log(response.data.body)
    const fetchedClusters = response.data.body;
    // console.log("these are the cluster",fetchedClusters)

    clusters = fetchedClusters.map((clusterData) => {
      return new Cluster(
        clusterData.uuid,
        clusterData.owner,
        clusterData.price,
        clusterData.why,
        clusterData.vision,
        clusterData.date,
        clusterData.picture,
        clusterData.type,
        clusterData.status
      );
    });


    if(clusters.length==0 && status=="active"){
  fetchSharedClustersFromServer();
    } else{
    renderClusters();
    }
  } catch (error) {
    console.error('Error fetching clusters:', error);
  }
}



// Call the fetchClustersFromServer function to fetch clusters when the page loads
fetchClustersFromServer("active");


