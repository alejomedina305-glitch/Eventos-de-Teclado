//keydown
const input = document.querySelector("input");
const log = document.getElementById("log");
input.addEventListener("keydown", logKey);
function logKey(e) {
  log.textContent += ` ${e.code}`;
};

//keypress
window.addEventListener("keypress", function(event) {
    let mensaje = document.getElementById("mensaje");
    switch (event.key.toLowerCase()) {
        case "a":
            mensaje.innerHTML = "<h1 id='a'>Presionaste A</h1>";
            break;
        case "b":
            mensaje.innerHTML = "<h1 id='b'>Presionaste B</h1>";
            break;
        case "c":
            mensaje.innerHTML = "<h1 id='c'>Presionaste C</h1>";
            break;
        default:
            mensaje.innerHTML = "<p>Presionaste: " + event.key + "</p>";
            break;
    }
});