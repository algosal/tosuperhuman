
  let report_insert_url = 'https://3dnpgsl6pk.execute-api.us-east-1.amazonaws.com/v1/sellreports'
function insertReportToTheReportTable(cluster) {
    let clusterUUID = cluster.uuid;
    // console.log(cluster);
    if (cluster.status == 'locked') {
        clusterUUID = cluster["visions-uuid"]; 
    } else {
        clusterUUID = cluster.uuid; 
    }
    let reportObject = {
        "cluster-uuid": clusterUUID,  // Replace with the actual report UUID generated from the frontend
        "owner": sessionStorage.getItem('owner'),
        "vision": cluster.vision,             // Replace with the actual email of the owner from the frontend
    }
    return axios.post(report_insert_url, reportObject).then(data =>{
        // console.log(data);
        return data.data.statusCode;
    }    
    );
}
  