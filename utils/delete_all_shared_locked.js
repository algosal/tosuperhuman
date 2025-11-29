function delete_allShared_locked(uuid){
    let delete_url = 'https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/deleteallsharedlocked';
    axios.delete(delete_url,{data:{'visions-uuid':uuid}})
    .then(data=>console.log(data));
}