
async function displayNeurons() {
    verifyToken(sessionStorage.getItem('authToken')); 
    neurons = [];
    let neuronContainer = document.getElementById('neuronContainer');
   removeAllChildren(neuronContainer);
   let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/neurons";
   let nucleus_uuid_from_search_params = {"nucleus_uuid" : nucleusUUID};
   await axios.put(url,nucleus_uuid_from_search_params).then(data=>{
       neurons = data.data.body;
   }).catch(e=>{alert("No Neurons Found. May be in Error")});
     
   if(neurons.length == 0 )
   alert("No Neurons Found");
    neurons.forEach(neuron => {
        let circle = document.createElement('div');
        circle.className = 'neuron-circle';
        circle.style.position = "absolute";
        circle.style.top = 15 + Math.random()*60 + "vh"
        circle.style.left = 15 + Math.random()*45 + "vw"

        // console.log(neuron)
      
        
        if (neuron.neuron_feeling_negative) {
            circle.classList.add('red');
            if(neuron.neuron_type == "Organic"){
                circle.style.animationName = "glow-good-neuron-red";
                }
        } else {
            circle.classList.add('blue');
            if(neuron.neuron_type == "Organic"){
                circle.style.animationName = "glow-good-neuron-blue";
                }
        }
        
        circle.innerText = neuron.neuron_title;
        let emotion_info=""; 
        if(neuron.neuron_type_abb){
         emotion_info = "\nThis Neuron has the emotions of " + neuron.neuron_type_abb;
        }
        circle.addEventListener('click', function() {
            alert(neuron.date + ' UTC \nTitle: ' + neuron.neuron_title + '\nDescription: ' + neuron.neuron_description + 
            "\nNegative Feelings are " + neuron.neuron_feeling_negative + 
            emotion_info);
        });
        
        neuronContainer.appendChild(circle);
    });
}

// Call the function to display the neurons
displayNeurons();