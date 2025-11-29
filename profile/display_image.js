// Get references to the file input and image preview div
let fileInputForImage = document.getElementById('profilePicture');
const imagePreview = document.getElementById('imagePreview');

// Add event listener to the file input
fileInputForImage.addEventListener('change', (event) => {
  const file = event.target.files[0];

  // Check if a file is selected
  if (file) {
    // Create a FileReader object to read the file
    const reader = new FileReader();

    // Set up the FileReader onload event
    reader.onload = (e) => {
      // Set the background image of the preview div
      imagePreview.style.backgroundImage = `url('${e.target.result}')`;
    };

    // Read the file as a data URL
    reader.readAsDataURL(file);
  }
});
