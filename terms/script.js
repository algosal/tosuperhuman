fetch('terms.txt')
  .then(response => response.text())
  .then(text => {
    const termsContent = document.getElementById('termsContent');
    termsContent.innerHTML = text;
  })
  .catch(error => console.log('Error fetching terms:', error));
