//looks the same in the public wall 
  function renderMyPublicClusters() {
    clusterInfo.innerHTML = '';
  
    clusters.forEach(async function (cluster, index) {
      const clusterContainer = document.createElement('div');
      clusterContainer.classList.add('cluster-container');
  
      const clusterPicture = document.createElement('img');
      clusterPicture.classList.add('cluster-picture');
      clusterPicture.onclick = () => {
          alert("not allowed to write on the cluster, you can only take the report");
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
        alert("Could be deleted on Request. This feature is not available in the beta version");
     
        // let cluster_to_be_deeted = clusters.splice(index, 1);
        // console.log(cluster_to_be_deeted[0].uuid);
        // let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/share";
        // let uuid_object = { uuid: cluster_to_be_deeted[0].uuid };
        // console.log(JSON.stringify(uuid_object))
        // axios.delete(url, { data: { uuid: cluster_to_be_deeted[0].uuid } }).then(data => console.log(data))
        // // axios.delete(url, { data: { uuid: cluster_to_be_deeted[0].uuid } }).then(data => console.log(data))
        // renderSharedClusters();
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
 sharingFriends.innerHTML = '&#x1F91D;'; // Unicode for camera character
 sharingFriends.addEventListener('click', function () {  
     window.open("../../sharing/index.html?visions-uuid=" + cluster.uuid);
 });



////////////////////////////////////////////this gives the modal to share


      const makePublicButton = document.createElement('button');
      makePublicButton.classList.add('sendSubconscious-button');
      makePublicButton.innerHTML = '📷'//'🚩'; // Unicode for report character

      makePublicButton.addEventListener('click', ()=>createOpenModal(cluster.uuid));
  

      // Open Modal function
      function createOpenModal(visions_uuid) {
        my_link();
       
        // Create modal elements
        var modal = document.createElement("div");
        modal.className = "modal";

        var modalContent = document.createElement("div");
        modalContent.className = "modal-content";

        var closeButton = document.createElement("span");
        closeButton.className = "close";
        closeButton.innerHTML = "&times;";
        closeButton.addEventListener("click", closeModal);

        var linkText = document.createElement("p");
        linkText.textContent = "Here is the link to share:";

        var shareLink = document.createElement("input");
        shareLink.type = "text";
        shareLink.value = "we are generating the link. please wait"
        shareLink.readOnly = true;

        // console.log(visions_uuid)
        async function my_link(){
          return await axios.post('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/marketing-visions',
          {"visions-uuid":visions_uuid})
          .then(data=>{
            // console.log(data)
            shareLink.value = JSON.parse(data.data.body) + "#";
            return data.data.body
          });
        };

        var copyButton = document.createElement("button");
        copyButton.textContent = "Copy Link";
        copyButton.classList.add('button-copy')
        copyButton.addEventListener("click", copyLink);

        var copyMessage = document.createElement("span");
        copyMessage.id = "copyMessage";

        // Append elements to modal
        modalContent.appendChild(closeButton);
        modalContent.appendChild(linkText);
        modalContent.appendChild(shareLink);
        modalContent.appendChild(copyButton);
        modalContent.appendChild(copyMessage);

        modal.appendChild(modalContent);

        // Append modal to the body
        document.body.appendChild(modal);

        // Show the modal
        modal.style.display = "block";
      }

      // Close Modal function
      function closeModal() {
        var modal = document.querySelector(".modal");
        document.body.removeChild(modal);
      }

      // Copy Link function
      function copyLink() {
        var shareLink = document.querySelector(".modal-content input");
        shareLink.select();
        shareLink.setSelectionRange(0, 99999);
        document.execCommand("copy");

        var copyMessage = document.getElementById("copyMessage");
        copyMessage.innerText = "Link copied to clipboard!";
      }
///////////////////////////////////////EXTREMLY IMPORTANT ISSUE PROBLEM TO BE UNDERSTOOD
// // Add click event listener to the button
// var button = document.querySelector("button");
// button.addEventListener("click", createOpenModal);

  /////////////////////////////////////this is sending back to active really. It is not required because the share button is active now



  ////---------------------------------this is the share button

  
  const subconsciousButton = document.createElement('button');
  subconsciousButton.classList.add('share-again-button');
  subconsciousButton.classList.add('color-white');
  subconsciousButton.innerHTML = "&#x1F46B"; //friend =&#x1F465;
  // subconsciousButton.innerHTML = "&#x1F4B2;"; //💲 character 

  subconsciousButton.addEventListener('click', function () {

    if (cluster.status == "public") {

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
  async function fetchMyPublicClustersFromServer(status) {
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
      renderMyPublicClusters();
    } catch (error) {
      console.error('Error fetching clusters:', error);
    }
  }
  
  
  
  // Call the fetchClustersFromServer function to fetch clusters when the page loads
//   fetchClustersFromServer("active");
  
  
  