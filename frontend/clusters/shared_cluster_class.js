class SharedCluster {
    constructor(uuid = "", vision_uuid, offeror, offeror_name, offeree, permissions, price = 0.00, why, vision, date, picture, type = "C", status = "") {
      this.uuid = uuid;
      this['viison-uuid']=vision_uuid;
      this.owner = offeror;
      this['offeror-name']=offeror_name
      this.offeree = offeree;
      this.permissions = permissions;
      this.price = price;
      this.why = why;
      this.vision = vision;
      this.date = date;
      this.picture = picture;
      this.type = type;
      this.status = status;
    }
  }
  
