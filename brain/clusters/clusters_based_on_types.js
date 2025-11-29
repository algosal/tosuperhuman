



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




const locked = document.getElementById('locked');
locked.addEventListener('click', get_locked_visions)

function get_locked_visions(){
    fetchMySharedClustersFromServer('locked')
}


const public = document.getElementById('public');
public.addEventListener('click', get_public_visions)

function get_public_visions(){
    fetchMyPublicClustersFromServer('public')
}


const settings = document.getElementById('settings');
settings.addEventListener('click',settings_of_profile)

function settings_of_profile(){
    window.open("../../profile/index.html")
}


const reports = document.getElementById('reports');
reports.addEventListener('click', allBoughtReports);

function allBoughtReports() {
    // alert("in the report section");
    window.open("../../utils/myreports/reports.html");
}