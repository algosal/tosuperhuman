

function change_neuron_valence(){
    let neuron_img = document.getElementById('neuron');
    if(neuronValenceBit.checked){
    neuron_img.classList.remove('good-neuron');
    neuron_img.classList.add('bad-neuron');
    // console.log("checked")
    }else{
        // console.log("UN checked")
    neuron_img.classList.remove('bad-neuron');
    neuron_img.classList.add('good-neuron');
    }

}