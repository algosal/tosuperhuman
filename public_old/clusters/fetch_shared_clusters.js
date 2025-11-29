// const share = document.getElementById('share');
// share.addEventListener('click',fetch_shared_visions)

// function fetch_shared_visions(){
//     fetchSharedClustersFromServer('shared'); 
//     alert("our new clusters will be fetched from here. ");
// }
  
  function renderSharedClusters() {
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
      clusterVision.innerText = "vision: " + cluster.vision + " \nby\n " + cluster['offeror-name'];
      // console.log(cluster.vision)
      clusterContent.append(clusterVision);
  
      const deleteButton = document.createElement('button');
      deleteButton.classList.add('delete-button');
      deleteButton.innerHTML = '&#128465;'; // Unicode for recycle bin character
  
      deleteButton.addEventListener('click', function () {
        let cluster_to_be_deeted = clusters.splice(index, 1);
        console.log(cluster_to_be_deeted[0].uuid);
        let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/share";
        let uuid_object = { uuid: cluster_to_be_deeted[0].uuid };
        console.log(JSON.stringify(uuid_object))
        axios.delete(url, { data: { uuid: cluster_to_be_deeted[0].uuid } }).then(data => console.log(data))
        // axios.delete(url, { data: { uuid: cluster_to_be_deeted[0].uuid } }).then(data => console.log(data))
        renderSharedClusters();
      });
  
      const reportButton = document.createElement('button');
      reportButton.classList.add('report-button');
      reportButton.innerHTML = '&#x1F4C4;'; // Unicode for report character
      reportButton.addEventListener('click', function () {
        let userDecisionToBuyTheReport = prompt('You will be charged a non refundable fee of $7.99.' +
          'Please make sure that you have enough neurons stored in your artificial brain to carry on.' +
          'To Accept the responsibility write YES in All CAPS and press enter.\n');
        console.log(userDecisionToBuyTheReport);
        if (userDecisionToBuyTheReport === "YES") {
          window.open("../../reports/index.html?nucleus_uuid=" + cluster.uuid);
        } else {
          alert("You did not Consent.\nYou did not get Charged");
        }
      });
  
  
  
  
      //////////////////////////////////////////////////////////////////////////////////////////////
  
      ////////////////////////////////////////////////////////////////////////////////
  
  
      const subconsciousButton = document.createElement('button');
      subconsciousButton.classList.add('subconscious-button');
      subconsciousButton.classList.add('color-white');
      subconsciousButton.innerHTML = "&#x1F46B"; //friend =&#x1F465;
      // subconsciousButton.innerHTML = "&#x1F4B2;"; //💲 character 
  
      subconsciousButton.addEventListener('click', function () {
  
        if (cluster.status == "active") {
  
          cluster_to_be_shared = {
            "visions-uuid": cluster.uuid,
            "owner":cluster.owner,
            "offeror": sessionStorage.getItem('owner'),
            "offeree": "",
            "why": cluster.why,
            "vision": cluster.vision,
            "picture": cluster.picture,
            "offeror-name": sessionStorage.getItem('offeror-name'),
            "permission": ""
          }
  
          to_share_dialog.showModal();
        } else {
          alert("Cluster must be at Conscious Level to be Shared");
        }
      });
  
      // console.log(cluster.status)
      // console.log(cluster)

      const makePublicButton = document.createElement('button');
      makePublicButton.classList.add('sendSubconscious-button');
      makePublicButton.classList.add('make-public');
      makePublicButton.innerHTML = '🌎'; // Unicode for report character

      // let display_status_value = "";
      // if (cluster.status == "active") {
      //   makePublicButton.innerHTML = '🌎'; // Unicode for subconscious character
      //   display_status_value = "subconscious";
      // } else {
      //   makePublicButton.innerHTML = '🌎'; // Unicode for report character
      //   display_status_value = "active";
      // }
  
  
      // let conscious_twist_object = {
      //   "uuid": cluster.uuid,
      //   "status": display_status_value
      // }
      makePublicButton.addEventListener('click', function () {
        // //checking active membership. Active membership and Active conscious clusters; a lttle confusing
        // if (sessionStorage.getItem('membership') === "shared") {
        //   axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusterstatuschange", conscious_twist_object);
        //   fetchClustersFromServer("active"); //fetching active clusters    
        // } else {
        //   alert("You Must be a Manifestor to Use Subconscious");
        //   window.open("https://tosuperhuman.com/products");
        // }
        if(cluster.owner==sessionStorage.getItem('owner')){
        alert("public is coming");
        }else{
          alert("You must be the owner to go Public");
        }
      });
  
  
  
  
      clusterContainer.appendChild(clusterContent);
      clusterContainer.appendChild(clusterPicture);
      clusterContainer.appendChild(deleteButton);
      clusterContainer.appendChild(reportButton);
      clusterContainer.appendChild(subconsciousButton);
      clusterContainer.appendChild(makePublicButton);
      clusterInfo.appendChild(clusterContainer);
    });
  
  
  
  }
  





  // Fetch all clusters from the server
  async function fetchSharedClustersFromServer(status) {
    let url = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusters'; // Replace with your server-side endpoint
    url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusterbytatus";
    url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/share"
    let owner = sessionStorage.getItem('owner');
    try {
      const response = await axios.put(url, {
        "offeree": owner,
        "status": status
      }).then(data=>(data.data.body));
      // console.log(response.data.body)
      const fetchedClusters = response;
      console.log("these are the cluster",fetchedClusters)
      clusters = fetchedClusters.map((clusterData) => {
        return new SharedCluster(
          clusterData.uuid,
          clusterData['vision-uuid'],
          clusterData.owner, 
          clusterData.offeror,
          clusterData['offeror-name'],
          clusterData.offeree,
          clusterData.permission,
          clusterData.price,
          clusterData.why,
          clusterData.vision,
          clusterData.date,
          clusterData.picture,
          clusterData.type,
          clusterData.status
        );
      });
  // console.log("Shared CLusters in action")
      renderSharedClusters();
    } catch (error) {
      console.error('Error fetching clusters:', error);
    }
  }
  
  
  
  // Call the fetchClustersFromServer function to fetch clusters when the page loads
//   fetchClustersFromServer("active");
  
  
  