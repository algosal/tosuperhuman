class SharedCluster {
    constructor(uuid = "", vision_uuid, owner,offeror, offeror_name, offeree, permission, price = 0.00, why, vision, date, picture, type = "C", status = "") {
      this.uuid = uuid;
      this['visions-uuid']=vision_uuid;
      this.owner = owner;
      this.offeror = offeror; 
      this['offeror-name']=offeror_name
      this.offeree = offeree;
      this.permission = permission;
      this.price = price;
      this.why = why;
      this.vision = vision;
      this.date = date;
      this.picture = picture;
      this.type = type;
      this.status = status;
      
    }
  }
  
/*new SharedCluster(
          clusterData.uuid,
          clusterData['visions-uuid'],
          clusterData.owner, 
          clusterData.offeror,
          clusterData['offeror-name'],
          clusterData.offeree,
          clusterData.permission,
          clusterData.price,
          clusterData.why,
          clusterData.vision,
          clusterData.date,
          clusterData.picture,
          clusterData.type,
          clusterData.status
        );*/