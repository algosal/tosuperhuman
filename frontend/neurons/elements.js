const nucleusUUID = new URLSearchParams(window.location.search).get("nucleus_uuid");
let neurons=[];
let page=''; 
let nucleus_owner = sessionStorage.getItem('owner');


// Get the modal element
let modal = document.getElementById("neuronModal");

let neuron_heading = document.getElementById("dialog-heading");
let neuron_img = document.getElementById('neuron');
let neuronValenceBit = document.getElementById("neuron_feeling_negative");
let totalIntensity = document.getElementById("total_intensity");


// if(page=='index'){

  // Get the button that opens the modal
  let sixth = document.getElementById("Sixth");
  let vision = document.getElementById("Vision");
  let auditory = document.getElementById("Auditory");
  let touch = document.getElementById("Touch");
  let taste = document.getElementById("Taste");
  let smell = document.getElementById("Smell");

// }

let doubts = document.getElementById('Doubts');
let anger = document.getElementById('Anger');
let rationale = document.getElementById('Rationale');
let decision = document.getElementById('Decision');
let fact = document.getElementById('Fact');
let idea = document.getElementById('Idea');

// console.log("in elements")

let my_solution = document.getElementById("My Solution");
let mastery = document.getElementById('Mastery');
let ask_help = document.getElementById('Ask Help');



