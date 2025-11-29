async function loadColleagues() {
    // Get the search parameters from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const visionsUuid = urlParams.get('visions-uuid');
    // console.log(visionsUuid)
    // Make a GET request to fetch the list of colleagues
    await axios.put('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/myshared', {
        "visions-uuid": visionsUuid
    })
      .then(response => {
        // console.log(response.data.body)
        const colleagues = Array.from(JSON.parse(response.data.body));
        // console.log(colleagues)
  
        // Create the list items for each colleague
        const colleaguesList = document.getElementById('colleagues-list');
     
        
        if(colleagues.length > 0){
        colleagues.forEach(colleague => {
          console.log(colleague);
          const listItem = document.createElement('li');
          listItem.innerHTML = `<div class="li"><button onclick="deleteColleague('${colleague.uuid}')">Delete</button> <span class='permission-text'>${colleague.permission}</span> ${colleague.offeree} </div>`;
          colleaguesList.appendChild(listItem);
        });
      }else{
        const listItem = document.createElement('li');
        listItem.innerHTML = `<div class="li">No Colleagues found in this Vision. <p>Two Minds are Better than One</p><p>Add Friends to Increase Vision Efficiency</p></div>`;
        colleaguesList.appendChild(listItem);
      }

      })
      .catch(error => {
        console.error('Error:', error);
      });
  }
  
  function deleteColleague(colleagueId) {
    // console.log(typeof(colleagueId));
    // console.log(colleagueId);

    // Make a DELETE request to delete the colleague
    axios.delete('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/share', {data:{
      "uuid":colleagueId,
      "email":sessionStorage.getItem('owner')
  }})
      .then(response => {
        console.log(response.data.body);
        if(response.data.body=="unauthorized"){
          window.location.href = "https://tosuperhuman.com/unauthorized";
        }else{
         location.reload();
        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
  }
  