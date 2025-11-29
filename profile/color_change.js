const colorInput = document.getElementById('colorInput');
const pictureContainer = document.getElementById('imagePreview');
//sets default value onload
let user_color = '#0000ff';
pictureContainer.style.boxShadow = `inset 10px 50px 100px ${user_color}`;

colorInput.addEventListener('input', function() {
    const selectedColor = colorInput.value;
    const boxShadowValue = `inset 10px 50px 100px ${selectedColor}`;
    pictureContainer.style.boxShadow = boxShadowValue;
  });



  // Helper function to convert a File to a base64-encoded string
function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
  
      reader.onload = () => {
        resolve(reader.result);
      };
  
      reader.onerror = (error) => {
        reject(error);
      };
  
      reader.readAsDataURL(file);
    });
  }
  