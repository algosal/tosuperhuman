let ClusterName = '';
let neurons = [];
let nucleus_uuid_object = {
  "nucleus_uuid": 'nucleus_uuid_from_reports_table'
}

// Get the search parameters from the current URL
let searchParams = new URLSearchParams(window.location.search);

//cluster uuid
let nucleus_uuid_from_reports_table = '';

// Retrieve a specific parameter by name
let report_from_url = searchParams.get('report_uuid');

if(!report_from_url){
  window.location.href = "../brain/login/index.html"
} else {

  //needs to be fetched
  nucleus_uuid_from_reports_table = 'please eneter yje jk;ldKL;';
  nucleus_uuid_object = {
  "nucleus_uuid": 'nucleus_uuid_from_reports_table'
  }
  
  get_nucleus(nucleus_uuid_object);
}


const { jsPDF } = window.jspdf;

// Create a new jsPDF instance
const doc = new jsPDF();





//////////////////////////Generate Report





//////////////////////////////////////////////////////////////////////////////////////////calculations
let nucleus_intensity = 0;
let negative_feelings = 0;
let neurons_length = 0; 
let average_nucleus_intensity = 0;
let negative_tendency = 0;
let positive_tendency = 0;

let tendency = "positivity";
let final_decision = "";
let last_comment = ` Finally, the decision is yours to carry on to this vision or not. If you want to carry on with it, you could choose to impress this on the subconscious,` +
` or if you want to release this thought that has really not been developed as vision, you could do that and expect to do something better`+
` and what you like more than this. We certainly hope you decide what you think is the best as this program is to enable everyone to imagine and create. `; 



function makeFeelings(neurons)
{
  neurons_length = neurons.length;
neurons.forEach(neuron_from_dynamodb => {
  let neuron = new Neuron(
    neuron_from_dynamodb.neuron_title.S, 
    neuron_from_dynamodb.total_intensity.S, 
    neuron_from_dynamodb.neuron_feeling_negative.BOOL, 
    Array.from(neuron_from_dynamodb.intensity_factors.S), 
    neuron_from_dynamodb.neuron_description.S, 
    neuron_from_dynamodb.neuron_type.S, 
    neuron_from_dynamodb.neuron_type_abb, 
    neuron_from_dynamodb.neuron_owner.S, 
    neuron_from_dynamodb.neuron_uuid.S,
    neuron_from_dynamodb.nucleus_owner.S, 
    neuron_from_dynamodb.nucleus_uuid.S
    ) 

    // console.log(neuron.total_intensity)
    // console.log(nucleus_intensity)
    nucleus_intensity = nucleus_intensity + parseInt(neuron.total_intensity);
    if(neuron.neuron_feeling_negative == true){
  negative_feelings +=1; 
}
});
average_nucleus_intensity = nucleus_intensity / neurons_length;
negative_tendency = negative_feelings/neurons.length;
positive_tendency = 1 - parseFloat(negative_tendency);
// console.log(negative_tendency)
if(positive_tendency>negative_tendency){
  tendency = "positivity";
  final_decision = "go further if this is your dream and it is legal because you are already positive. It does not hurt to try your dreams."
}else{
  tendency = "negativity";
  final_decision = "don't go further if you think you can't be positive.";
}

}





/////////////////////////////////////////////////////////////



// const { jsPDF } = window.jspdf;
// Generate PDF report function
function generatePDFReport(neurons, cluster) {

  // const doc = new jsPDF();
let cont = "This is the initial text";


  // Set the watermark text properties
  const watermarkText = "Conscious Neurons";
  const fontSize = 30;
  const opacity = 0.4;
  const rotation = 45;
  const bgColor = "#E6F2F8"; // Light blue color

  // Get the dimensions of the PDF page
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Calculate the watermark position
  const textWidth = doc.getStringUnitWidth(watermarkText) * fontSize / doc.internal.scaleFactor;
  const textHeight = fontSize / doc.internal.scaleFactor;
  let posX = (pageWidth - textWidth) / 2;
  let posY = (pageHeight - textHeight) / 2;
  posX = (pageWidth) / 1.8;
  posY = (pageHeight) / 1.6;



  doc.setTextColor(0);
  // Loop through each neuron and add its information as report
  let startY = 50; // Starting Y position for the first neuron
  const lineHeight = 10; // Line height for each neuron information



  // Get the canvas element
  const canvas = document.getElementById("canvas");

  // Get the 2D context of the canvas
  const context = canvas.getContext("2d");

  // Create an image element
  const image = new Image();

  // Set the source of the image
  image.src = "../brain/assets/platinum.png"; // Replace with your image path





  ////////////////////////first page///////////////////////////////////////





  // When the image is loaded, draw it as a header occupying 10% of the page's height
  image.onload = function () {
    // Draw the image as a header with the adjusted dimensions
    // context.drawImage(image, -10, -50, 100, 300);
    context.drawImage(image, 0, 0, 200, 250);

    ///////////////////////////////


    // Add the watermark background color
    doc.setFillColor(bgColor);
    doc.rect(0, 50, pageWidth, pageHeight, "F");
    //Add Logo
    doc.addImage(canvas.toDataURL("image/jpeg"), "JPEG", 0, 0, canvas.width, 50);

    // Add cluster title as heading
    doc.setFontSize(50);
    doc.setTextColor(255);
    doc.text("Conscious Neurons", 50, 25);
    doc.setFontSize(20);
    doc.text("Imagination to Creation", 134, 35);
    doc.text(`${cluster.owner.S}`, 10, 43);
    doc.setTextColor(0,0,125);
    doc.setFontSize(20);
    let formattedDate = formatDate(cluster.date.S);
    doc.text("This Cluster Started on " + formattedDate, 5, 60); 
    doc.setTextColor(0);
    doc.setFontSize(10);
    cont = `\tThe Average Intellectual and Emotional Intensity of this cluster is: ${average_nucleus_intensity}%` + 
   ". The vision for this cluster was: "+ cluster.vision.S;

   
   
   // doc.text(cont, 10, 80);
    let lines_array = write_paragraph(cont, 20, 80);
    let spacing_cluster_page = lineHeight * lines_array.length;
  let spacing_cluster_page2 =  write_paragraph("You showed more tendency towards " + `${tendency}.` +
   ` We think that ${final_decision}` +
   ` Your negative tendancy was ${negative_tendency * 100}% and Your positive tendancy was ${parseFloat(positive_tendency)*100}% for this cluster.`+
   last_comment
   , 20, spacing_cluster_page*5,480);



   let spacing_cluster_page3 =  write_paragraph("At the end of this report we would like thank you for using our "+
   "program and let you know that we are over here whenever you want us.", 20,80 + (lines_array.length + spacing_cluster_page2.length)*lineHeight,480)
   let spacing_cluster_page4 =  write_paragraph("FOR PRIVACY CONCERNS, WE DONOT SAVE YOUR REPORT. PLEASE SAVE IT. \n\n\nTo Super Human Team \n\n" + Date(), 20, 100 + (lines_array.length + spacing_cluster_page2.length+spacing_cluster_page3.length)*lineHeight,480)
   



    ////////////////////////////////



    doc.setFontSize(18);
    doc.setTextColor(255, 0, 0);
    // Array.from(neuron_from_dynamodb.intensity_factors.S), 

    neurons.forEach((neuron_from_dynamodb, index) => {
      let neuron = new Neuron(
        neuron_from_dynamodb.neuron_title.S, 
        neuron_from_dynamodb.total_intensity.S, 
        neuron_from_dynamodb.neuron_feeling_negative.BOOL, 
        Array.from(neuron_from_dynamodb.intensity_factors.S), 
        neuron_from_dynamodb.neuron_description.S, 
        neuron_from_dynamodb.neuron_type.S, 
        neuron_from_dynamodb.neuron_type_abb, 
        neuron_from_dynamodb.neuron_owner.S, 
        neuron_from_dynamodb.neuron_uuid.S,
        neuron_from_dynamodb.nucleus_owner.S, 
        neuron_from_dynamodb.nucleus_uuid.S
        ) 



      // Add a new page
      doc.addPage();
      

      // Add the watermark background color
      doc.setFillColor(bgColor);
      doc.rect(0, 50, pageWidth, pageHeight, "F");


      // Save the canvas as PDF
      // doc.addImage(canvas.toDataURL("image/jpeg"), "JPEG", 0, 0, canvas.width, 50);
      doc.addImage(canvas.toDataURL("image/jpeg"), "JPEG", 0, 0, canvas.width, 50);


      // Add the watermark text
      doc.setFontSize(fontSize);
      doc.setTextColor(200);
      doc.setOpacity = .4;
      // doc.rotate(rotation, posX, posY);
      doc.rotate = 45;
      doc.text(watermarkText, posX, posY, { angle: rotation, align: "center" });
      // doc.setOpacity(1);


      // const yPos = startY + index * lineHeight * 10;
      let yPos = startY;
      yPos = 70;







      //////////////////////////////////



      let right_side = doc.internal.pageSize.getWidth() - 10;
      // Add cluster title as heading
      doc.setFontSize(50);
      doc.setTextColor(255);
      doc.text("Conscious Neurons", 50, 25);
      doc.setFontSize(20);
      doc.text("Imagination to Creation", 134, 35);
      // doc.text(`${neuron.nucleus_owner}`, 134, 45, { align: "right" });
      doc.text(`${ClusterName}`, 10, 45);

      // let my_paragraph = write_paragraph(neuron.neuron_description);
      let feelings = "";
      // console.log(neuron)
      if(neuron.neuron_feeling_negative == true){
        feelings ="negative";
      }else{
        feelings = "positive";
      }
      doc.setFontSize(18);
      doc.setTextColor(0, 0, 125);
      doc.text(`Intensity: ${neuron.total_intensity}`, 170, 60);
      doc.text(`Neuron Owner: ${neuron.neuron_owner}`, 10, 60);
      doc.setFontSize(12);
      doc.setTextColor(0);
      doc.text(`This neuron started with the ${feelings}` + " feelings. ", 15,65);
      doc.text(`Neuron Title: ${neuron.neuron_title}`, 20, 70);
      doc.text(`Neuron Description:`, 20, 75);
      let lines_array = write_paragraph(neuron.neuron_description, 25, 80,480);
      let spacing1 = lineHeight * lines_array.length;
      write_paragraph(`\tThe Selected Sense of Conciousness for this Neuron was ${neuron.neuron_type} ` +
      `and the Decision Making Factors were based on ofcourse Intellect, and the emotional `+
      `factors were ${neuron.intensity_factors.join("").split(",").join(", ")}`, 15, 85 + spacing1,480);
      console.log(neuron)
      doc.setPage(index);
    });

    let  x_report_saved = doc.save(`${cluster.vision.S}.pdf`);
    // console.log(x)
    if(x_report_saved){
      // charge_credits();
      alert("Thanks for chosing the TSH.");
      window.location.href = "../brain/clusters/index.html";
    }
  }
  
}

// function charge_credits(){
//   axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/credits",{"email":`${cluster.owner.S}`})
//   .then(data=>{
//     console.log(JSON.parse(data.data.body).updated_credits)
//     // console.log(data)
//   sessionStorage.setItem('credits',JSON.parse(data.data.body).updated_credits); 
// });
// }





// console.log(nucleus_uuid_object)

function get_nucleus(nucleus_uuid_object) {
  

let report_url = "https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/report";
axios.put(report_url,nucleus_uuid_object).then(data=>{
  // console.log(data.data.date.S);
  cluster = data.data;
  ClusterName = cluster.vision.S;
  get_neurons();
})

}

// async function get_current_credits(){

//   await checkcredits().then(credits=>{
//     // console.log("this is data",credits);
//     //if credits returned are greater than 1 or equal to 1
//     if(credits>=1){
//     generatePDFReport(neurons, cluster);
//     }else{
//       alert("You Don't have enough Credits for this Sale, Sorry!.");
//       const msg_div = document.getElementById('message-div');
//       msg_div.innerHTML= `<h1>Credits Message</h1> \
//       <h2>Not Enough Credits</h2> \
//       <h3>Credit Balance:  ${credits}</h3>`
//       //  window.location.href="https://tosuperhuman.com/products";
//     }
//   });
// }


async function get_neurons(){
await axios.post(report_url,nucleus_uuid_object).then(data=>{
  neurons = Array.from(data.data);
  makeFeelings(neurons);
  // get_current_credits();
})
}
