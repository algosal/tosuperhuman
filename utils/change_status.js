//updated the status of the actual vision

async function changeStatusOfBaseVision(uuid, status) {
  let conscious_twist_object = {
    "uuid": uuid,
    "status": status
  }
  console.log(conscious_twist_object);
  return await axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/clusterstatuschange", conscious_twist_object).then(data=>console.log(data));
}