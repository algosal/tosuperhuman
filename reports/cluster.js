// File: cluster.js
 class Cluster {
    constructor(uuid = "", owner = sessionStorage.getItem("authToken"), price = 0.0, why, vision, date, picture, type = "C") {
      this.uuid = uuid;
      this.owner = owner;
      this.price = price;
      this.why = why;
      this.vision = vision;
      this.date = date;
      this.picture = picture;
      this.type = type;
    }
  }
  