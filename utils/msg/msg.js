function createDialogBox(title, message, buttonText) {
    // Create the dialog container
    var dialogContainer = document.createElement('div');
    dialogContainer.className = 'dialog-container';

    // Create the title element
    var titleElement = document.createElement('div');
    titleElement.className = 'dialog-title';
    titleElement.textContent = title;
    dialogContainer.appendChild(titleElement);

    // Create the message element
    var messageElement = document.createElement('div');
    messageElement.className = 'dialog-message';
    messageElement.textContent = message;
    dialogContainer.appendChild(messageElement);

    // Create the button element
    var buttonElement = document.createElement('button');
    buttonElement.className = 'dialog-button';
    buttonElement.textContent = buttonText;
    buttonElement.onclick = function () {
        closeDialogBox();
    };
    dialogContainer.appendChild(buttonElement);

    // Add the dialog container to the document body
    document.body.appendChild(dialogContainer);
}

function showDialogBox(title, message, buttonText) {
    // var title = "Dialog Box Title";
    // var message = "This is a custom dialog box with a delicate look.";
    // var buttonText = "Close";

    createDialogBox(title, message, buttonText);
}

function closeDialogBox() {
    var dialogContainer = document.querySelector('.dialog-container');
    if (dialogContainer) {
        document.body.removeChild(dialogContainer);
    }
}
