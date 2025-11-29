
function neuron_intensity(){
neuron_img.style.opacity = totalIntensity.value *.01; 
}
function neuron_positioning(){
    // let neuron_img = document.getElementById('neuron');
    neuron_img.style.position = 'absolute';
    neuron_img.style.top = (Math.random()*10) + "vh";
    neuron_img.style.left =  (Math.random()*10) + "vw";
}
