
  function renderMySharedClusters() {
    clusterInfo.innerHTML = '';
  
    clusters.forEach(async function (cluster, index) {
      const clusterContainer = document.createElement('div');
      clusterContainer.classList.add('cluster-container');
  
      const clusterPicture = document.createElement('img');
      clusterPicture.classList.add('cluster-picture');
      clusterPicture.onclick = () => {
        // console.log("cluster permission on load", cluster) 
        if(cluster.permission == "rw"){
        window.open("../neurons/index.html?nucleus_uuid=" + cluster.uuid)
        }else{
          alert("not allowed to write on the cluster, you can only take the report");
        }
       };
  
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
      clusterVision.innerText = "vision: " + cluster.vision;
      // console.log(cluster.vision)
      clusterVision.onclick=()=>{open('../../public_profiles/index.html?email=' + cluster.owner)}
      clusterContent.append(clusterVision);
  
      const deleteButton = document.createElement('button');
      deleteButton.classList.add('delete-button');
      deleteButton.innerHTML = '&#128465;'; // Unicode for recycle bin character
  
      deleteButton.addEventListener('click', function () {
        let cluster_to_be_deeted = clusters.splice(index, 1);
        delete_allShared_locked(cluster_to_be_deeted[0].uuid);
        changeStatusOfBaseVision(cluster_to_be_deeted[0].uuid, 'archived')
        console.log(cluster_to_be_deeted[0].uuid);
        let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/share";
        let uuid_object = { uuid: cluster_to_be_deeted[0].uuid };
        console.log(JSON.stringify(uuid_object))
        axios.delete(url, { data: { uuid: cluster_to_be_deeted[0].uuid } }).then(data => console.log(data))
        // axios.delete(url, { data: { uuid: cluster_to_be_deeted[0].uuid } }).then(data => console.log(data))
        renderSharedClusters();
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




  
  
  
  
      //////////////////////////////////////////////////////////////////////////////////////////////
  
      ////////////////////////////////////////////////////////////////////////////////

      //////////////////////////////////////////////////////////////////////////////// stars component al together with the axios calls here
      let starButton = await createRatingElement(cluster.uuid);

//  //////////////////////////////////


 const sharingFriends = document.createElement('div');
 sharingFriends.classList.add('sharing-friends');
 sharingFriends.innerHTML = '&#x1F91D;'; // Unicode for Collborators
 sharingFriends.addEventListener('click', function () {  
     window.open("../../sharing/index.html?visions-uuid=" + cluster.uuid);
 });



////////////////////////
      const makePublicButton = document.createElement('button');
      makePublicButton.classList.add('sendSubconscious-button');
      makePublicButton.classList.add('make-public');
      makePublicButton.innerHTML = '🌎'; // Unicode for report character

      makePublicButton.addEventListener('click', function () {
        // console.log(cluster)
        if(cluster.owner==sessionStorage.getItem('owner')){
          window.open('../../makepublic/index.html?uuid='+ cluster['uuid']);
          // console.log(cluster)
        // alert("public is coming");
        }else{
          alert("You must be the owner to go Public");
        }
      });
  
  /////////////////////////////////////this is sending back to active really. It is not required because the share button is active now

  // const sendSubconsciousButton = document.createElement('button');
  // sendSubconsciousButton.classList.add('sendSubconscious-button');
  //    sendSubconsciousButton.innerHTML = '💡'; // Unicode for report character

  // let conscious_twist_object = {
  //   "uuid": cluster.uuid,
  //   "status": "active"
  // }
  // sendSubconsciousButton.addEventListener('click', function () {
  //     axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusterstatuschange", conscious_twist_object);
  //     fetchClustersFromServer("active"); //fetching active clusters    

  // });



  ////---------------------------------this is the share button

  
  const subconsciousButton = document.createElement('button');
  subconsciousButton.classList.add('share-again-button');
  subconsciousButton.classList.add('color-white');
  subconsciousButton.innerHTML = "&#x1F46B"; //friend =&#x1F465;
  // subconsciousButton.innerHTML = "&#x1F4B2;"; //💲 character 

  subconsciousButton.addEventListener('click', function () {

    if (cluster.status == "locked") {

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

  ///////////////////////////////////////
  
  
      clusterContainer.appendChild(clusterContent);
      clusterContainer.appendChild(clusterPicture);
      clusterContainer.appendChild(deleteButton);
      clusterContainer.appendChild(reportButton);
      clusterContainer.appendChild(sharingFriends);
      clusterContainer.appendChild(starButton);
      clusterContainer.appendChild(subconsciousButton);
      clusterContainer.appendChild(makePublicButton);
      clusterInfo.appendChild(clusterContainer);
      
    });
  
  
  
  }
  





  // Fetch all clusters from the server and create an array named clusters
  async function fetchMySharedClustersFromServer(status) {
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
 
      // console.log("Shared CLusters in action")
      renderMySharedClusters();
    } catch (error) {
      console.error('Error fetching clusters:', error);
    }
  }
  
  
  
  // Call the fetchClustersFromServer function to fetch clusters when the page loads
//   fetchClustersFromServer("active");
  
  
  