let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/checkcredits"
let owner = sessionStorage.getItem('owner');
async function checkcredits(){
   return await axios.put(url,{"email":owner}).then(data=>{console.log(data.data[0]); return data.data[0]});
}

