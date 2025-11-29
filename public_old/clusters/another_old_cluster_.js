class Cluster {
    constructor(uuid, owner, price, why, vision, picture, type) {
      this.uuid = uuid;
      this.owner = owner;
      this.price = price;
      this.why = why;
      this.vision = vision;
      this.picture = picture;
      this.type = type;
    }
  }
  
  const clusterForm = document.getElementById('cluster-form');
  const clusterInfo = document.getElementById('cluster-info');
  const clusterDialog = document.getElementById('cluster-dialog');
  const openDialogBtn = document.getElementById('open-dialog-btn');
  
  let clusters = [];
  
  clusterForm.addEventListener('submit', function(event) {
    event.preventDefault();
  
    const uuid = document.getElementById('uuid-input').value;
    const owner = document.getElementById('owner-input').value;
    const price = document.getElementById('price-input').value;
    const why = document.getElementById('why-input').value;
    const vision = document.getElementById('vision-input').value;
    const picture = document.getElementById('picture-input').files[0];
    const type = document.getElementById('type-input').value;
  
    const cluster = new Cluster(uuid, owner, price, why, vision, picture, type);
    clusters.push(cluster);
  
    renderClusters();
  
    clusterDialog.close();
    clusterForm.reset();
  });
  
  openDialogBtn.addEventListener('click', function() {
    clusterDialog.showModal();
  });
  
  function renderClusters() {
    clusterInfo.innerHTML = '';
  
    clusters.forEach(function(cluster, index) {
      const clusterContainer = document.createElement('div');
      clusterContainer.classList.add('cluster-container');
  
      const clusterPicture = document.createElement('img');
      clusterPicture.classList.add('cluster-picture');
      clusterPicture.src = URL.createObjectURL(cluster.picture);
      clusterPicture.alt = 'Cluster Picture';
  
      const clusterContent = document.createElement('div');
      clusterContent.classList.add('cluster-content');
  
      const clusterWhy = document.createElement('p');
      clusterWhy.textContent = cluster.why;
  
      const clusterVision = document.createElement('p');
      clusterVision.textContent = cluster.vision;
  
      const clusterType = document.createElement('p');
      clusterType.classList.add('cluster-type');
      clusterType.textContent = cluster.type;
  
      const deleteButton = document.createElement('button');
      deleteButton.classList.add('delete-button');
      deleteButton.innerHTML = '&#128465;'; // Unicode for recycle bin character
  
      deleteButton.addEventListener('click', function() {
        clusters.splice(index, 1);
        renderClusters();
      });
  
      clusterContent.appendChild(clusterWhy);
      clusterContent.appendChild(clusterVision);
      clusterContent.appendChild(clusterType);
  
      clusterContainer.appendChild(clusterPicture);
      clusterContainer.appendChild(clusterContent);
      clusterContainer.appendChild(deleteButton);
  
      clusterInfo.appendChild(clusterContainer);
    });
  }
  