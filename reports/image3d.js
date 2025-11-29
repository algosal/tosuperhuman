function write_paragraph(cont,x,y,maxWidthParameter=500){

// Set the desired font style and size
doc.setFont("Salman Saeed", "normal");
doc.setFontSize(12);

// Define the boundaries for the text block
let maxWidth = maxWidthParameter; // Maximum width of the text block
const startX = x; // X-coordinate of the starting position
const startY = y; // Y-coordinate of the starting position

// Define the text content
const paragraph =  cont;
//"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec in turpis eu velit lobortis eleifend vel a mauris. Sed at est tristique, venenatis tellus id, tempor urna. Sed id aliquet ipsum, at lacinia mauris. Vestibulum consequat dignissim lectus, id gravida nulla pellentesque eget. Mauris tempor congue turpis ut lacinia.";

// Split the paragraph into individual words
const words = paragraph.split(" ");

let currentLine = ""; // Current line of text
let lines = []; // Array to store the lines of text

// Loop through each word
for (let i = 0; i < words.length; i++) {
  const word = words[i];
  const width = doc.getStringUnitWidth(currentLine + " " + word) * doc.internal.getFontSize();

  // If the width of the current line exceeds the maximum width, add it to the lines array and start a new line
  if (width > maxWidth) {
    lines.push(currentLine.trim());
    currentLine = word;
  } else {
    currentLine += " " + word;
  }
}

// Add the last line to the lines array
lines.push(currentLine.trim());
// lines.push(currentLine);

// Add the lines of text to the PDF document
let spacing = "";
for (let i = 0; i < lines.length; i++) {
  if(i==0){
    spacing = "\t";
  }
  else{
    spacing = "";
  }
  doc.text(spacing + lines[i], startX, startY + (i * 10));
}
return lines;
}




// Function to format the date in the desired format
function formatDate(date) {
  date = new Date(date);  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  
  return `${month}-${day}-${year}`;
}