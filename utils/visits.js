function visits(component){
    let visits_url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/visits";
    axios.put(visits_url,{"component":component});
}