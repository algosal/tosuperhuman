async function activation_check(email){
return await axios.put('https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/activated',{"email":email})
.then(data=>{
    return data.data;
});
}