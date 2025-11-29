 
      let emotionContainer = document.getElementById('emotionContainer');
      let emotionOpen = document.getElementById('emotion-open');
      emotionOpen.addEventListener('click', showEmotionalModal)
      function showEmotionalModal(){  
          emotionContainer.showModal(); 
        }
        
        
        function closeEmotionModal(){
            let selectedEmotions = [];
            let neuronTypeAbb = document.getElementById("neuron_type_abb");

          let checkboxes = document.getElementsByName('emotion');
            emotionContainer.close();
        checkboxes.forEach(function(checkbox) {
  if (checkbox.checked) {
    selectedEmotions.push(checkbox.value);
    checkbox.checked = false;
  }
});
const intensityFactors = document.getElementById("intensity_factors");
intensityFactors.value = selectedEmotions; 
    // console.log(selectedEmotions);
    selectedEmotions = [];

    }