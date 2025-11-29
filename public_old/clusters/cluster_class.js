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
  
