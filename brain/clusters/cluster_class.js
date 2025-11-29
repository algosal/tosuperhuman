class Cluster {
    constructor(uuid = "", owner = sessionStorage.getItem('authToken'), price = 0.00, why, vision, date, picture, type = "C", status = "") {
      this.uuid = uuid;
      this.owner = owner;
      this.price = price;
      this.why = why;
      this.vision = vision;
      this.date = date;
      this.picture = picture;
      this.type = type;
      this.status = status;
    }
  }
  

  // new Cluster(
  //   clusterData.uuid,
  //   clusterData.owner,
  //   clusterData.price,
  //   clusterData.why,
  //   clusterData.vision,
  //   clusterData.date,
  //   clusterData.picture,
  //   clusterData.type,
  //   clusterData.status
  //   );
  
