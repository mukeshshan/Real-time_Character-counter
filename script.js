var textInput = document.getElementById("textInput");
var counter = document.getElementById("counter");
var warning = document.getElementById("warning");

var maxLength = 200;

textInput.addEventListener("input", function () {

    var currentLength = textInput.value.length;
    var remaining = maxLength - currentLength;

    counter.textContent = currentLength + " / " + maxLength + " characters";

    if (remaining <= 0) {
        warning.textContent = "Character limit reached!";
        textInput.value = textInput.value.substring(0, maxLength);
    } else {
        warning.textContent = "";
    }

});