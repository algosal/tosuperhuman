function open_neuron_modal(sense) {
    const neuronType = document.getElementById("neuron_type");
    neuronType.value=sense.target.id; 
    neuron_heading.innerText= sense.target.id;
    modal.style.display = "block";
    modal.style.visibility = true; 

    // console.log(sense.target.id)
  }


function neuron_cleared(){
    let neuron_img = document.getElementById('neuron');
    let neuronTitle = document.getElementById("neuron_title");
    let neuronDescription = document.getElementById("neuron_description");
    let totalIntensity = document.getElementById("total_intensity");
    let neuron_feeling_negative = document.getElementById("neuron_feeling_negative");
    const neuronType = document.getElementById("neuron_type");
    const neuronTypeAbb = document.getElementById("neuron_type_abb");

    neuronTitle.value = ''
    neuronDescription.value = ''
    totalIntensity.value = 50;
    neuron_feeling_negative.value = false;
    neuron_feeling_negative.checked = false;

    neuron_img.style.position = 'absolute';
    neuron_img.style.top = 0 + "vh";
    neuron_img.style.left = 0 + "vh";
    neuron_img.classList.remove('bad-neuron');
    neuron_img.classList.add('good-neuron');
  
    neuronType.value='';
    neuronTypeAbb.value='';

  }

  function neuron_insert(neuron){

    let url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/neurons";
    let token = sessionStorage.getItem('authToken');
   if(verifyToken(token)){
    
    axios.post(url,neuron).then(data=>displayNeurons());
  // neurons.push(neuron)
   }
   else{
    window.location.href="../login/index.html";
   }
  }
  function neuron_display(){
    displayNeurons()
  }

  function removeAllChildren(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }
  