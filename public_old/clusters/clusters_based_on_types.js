



const subconscious = document.getElementById('subconscious');
subconscious.addEventListener('click', fetch_subconscious_display);

function fetch_subconscious_display(){
    fetchClustersFromServer("subconscious")    
}



const active_conscious = document.getElementById('active_conscious');
active_conscious.addEventListener('click', fetch_active_conscious);

function fetch_active_conscious(){
    fetchClustersFromServer("active")    
}

const share = document.getElementById('share');
share.addEventListener('click',fetch_shared_visions)

function fetch_shared_visions(){
    fetchSharedClustersFromServer('shared'); 
    // alert("our new clusters will be fetched from here. ");
}