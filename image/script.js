document.getElementById('uploadForm').addEventListener('submit', (event) => {
    event.preventDefault();
  
    const fileInput = document.getElementById('imageInput');
    const file = fileInput.files[0];
    console.log("thisisthefile",file)
  
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        console.log(reader)
        const base64Data = reader.result.split(',')[1];
        console.log(base64Data)
        const payload = {
          filename: file.name,
          contentType: file.type,
          base64Data: base64Data
        };
  
    console.log(payload)
            // Send payload to Lambda function
        fetch('https://jkooygp4hh6bqtqvns2cr3wki40mtnas.lambda-url.us-east-1.on.aws/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
          .then(response => response.json())
          .then(data => {
            document.getElementById('message').textContent = data.message;
          })
          .catch(error => {
            console.error(error);
            document.getElementById('message').textContent = 'Failed to upload image';
          });
      };
  
      reader.readAsDataURL(file);
    }
  });
  