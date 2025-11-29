const form = document.getElementById("public-form");
const pictureInput = document.getElementById("picture");
const previewImage = document.getElementById("preview");
const messageHeading = document.getElementById("message");
const copyLinkButton = document.getElementById("copy-link");
const copySymbol = document.getElementById("copy-symbol");
let owner = '';
messageHeading.hidden = true;


form.addEventListener("submit", (e) => {
  e.preventDefault();
  if(!sessionStorage.getItem('owner')){
    alert('you are not logged on');
    // window.location.href="https://tosuperhuman.com";
  }else{
    owner = sessionStorage.getItem('owner');
  }
  const file = pictureInput.files[0];
  const reader = new FileReader();

  reader.addEventListener("load", () => {
    const imageData = reader.result.split(",")[1]; // Extract base64-encoded image data
    const data = {
      "visions-uuid": getUUIDFromSearchParams(),
      "final-name": form.elements["final-name"].value,
      "value-proposition": form.elements["value-proposition"].value,
      "value-exchange": form.elements["expected-value"].value,
      "related-industry": form.elements["related-industry"].value,
      "picture": imageData,
      "owner": owner,
      "offeror-name":sessionStorage.getItem('offeror-name')
    };

    // console.log(data)

    axios.post("https://d86i6v9k6d.execute-api.us-east-1.amazonaws.com/v1/public", data)
      .then(function(response) {
        console.log(response.data);
        if(response.data.statusCode=='200'){
          changeStatusOfBaseVision(data['visions-uuid'], 'public');
          delete_allShared_locked(data['visions-uuid'],);

        }
        if(response.data.statusCode=='400'){
          messageHeading.innerText='This vision does not exist.'
        }
        if(response.data.statusCode=='301'){
          messageHeading.innerText='This vision is already Public.'
        }
        // Handle successful response
        messageHeading.style.display = "block";
        copyLinkButton.href = response.data.body + "#";
        form.hidden = true;
      })
      .catch((error) => {
        console.log(error);
        // Handle error response
      });
  });

  if (file) {
    reader.readAsDataURL(file);
    previewImage.src = URL.createObjectURL(file);
    previewImage.hidden = false;
    document.getElementById("file-name").textContent = file.name;
  }
});

function getUUIDFromSearchParams() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("uuid");
}

copySymbol.addEventListener("click", () => {
  const textarea = document.createElement("textarea");
  textarea.value = copyLinkButton.href;
  alert("copied: " + textarea.value)
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
});

// const pictureInput = document.getElementById("picture");
// const previewImage = document.getElementById("preview");

pictureInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.addEventListener("load", () => {
    previewImage.src = reader.result;
    previewImage.hidden = false;
    document.getElementById("file-name").textContent = file.name;
  });

  if (file) {
    reader.readAsDataURL(file);
  }
});
