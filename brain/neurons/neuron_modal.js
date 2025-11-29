// console.log("in neuron_modal");
  totalIntensity.addEventListener('input', neuron_intensity);
  totalIntensity.addEventListener('change', neuron_positioning);
  neuronValenceBit.addEventListener('change', change_neuron_valence);

  // Get the <span> element that closes the modal
  const closeBtn = document.getElementsByClassName("close")[0];

  // Close the modal when the user clicks on <span> (x)
  closeBtn.addEventListener("click", function() {
    modal.style.display = "none";
    neuron_cleared(); 
  });

  // Close the modal when the user clicks outside of it
  window.addEventListener("click", function(event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });

  document.getElementById("neuronForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission
    
    // Get input values
    const neuronTitle = document.getElementById("neuron_title").value;
    const totalIntensity = document.getElementById("total_intensity").value;
    const neuron_feeling_negative = document.getElementById("neuron_feeling_negative").checked;
    const intensityFactors = document.getElementById("intensity_factors").value;
    const neuronDescription = document.getElementById("neuron_description").value;
    const neuronType = document.getElementById("neuron_type").value;
    const neuronTypeAbb = document.getElementById("neuron_type_abb").value;
    let neuronOwner = document.getElementById("neuron_owner").value;
    neuronOwner = neuron_owner;
    const neuronUUID = document.getElementById("neuron_uuid").value;
    const nucleusOwner = document.getElementById("nucleus_owner").value;
    // Create Neuron object
    const neuron = new Neuron(
      neuronTitle,
      totalIntensity,
      neuron_feeling_negative,
      intensityFactors,
      neuronDescription,
      neuronType,
      neuronTypeAbb,
      neuronOwner,
      neuronUUID,
      nucleus_owner,
      nucleusUUID
    );
    
    // Do something with the created Neuron object
    // console.log(neuron);
    neuron_insert(neuron);

    neuron_cleared();
    // Close the modal
    modal.style.display = "none";
  });

