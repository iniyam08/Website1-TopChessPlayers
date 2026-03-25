function myFunctionw() {
 document.body.classList.toggle("dark-mode");
}


var iMagnus = 0; // Unique name
var txtMagnus = 'Magnus Carlsen is a Norwegian chess grandmaster. Carlsen is a five-time World Chess Champion, reigning six-time World Rapid Chess Champion, reigning nine-time World Blitz Chess Champion and the reigning FIDE Freestyle Chess World Champion.'
var speedMagnus = 50;

function typeWriterMagnus() {
  if (iMagnus < txtMagnus.length) {
    document.getElementById("y").innerHTML += txtMagnus.charAt(iMagnus);
    iMagnus++;
    setTimeout(typeWriterMagnus, speedMagnus);
  }
}


var iVishy = 0; 
var txtVishy = 'Viswanathan "Vishy" Anand is an Indian chess grandmaster. Anand is a five-time World Chess Champion, a two-time World Rapid Chess Champion, a two-time Chess World Cup Champion, a World Blitz Chess Cup Champion, and a six-time Chess Oscar Winner.';
var speedVishy = 50;

function typeWriterVishy() {
  if (iVishy < txtVishy.length) {
    document.getElementById("yes").innerHTML += txtVishy.charAt(iVishy);
    iVishy++;
    setTimeout(typeWriterVishy, speedVishy);
  }
}

var i = 0;
var txt = 'Judit Polgár is a Hungarian chess grandmaster, widely regarded as the strongest female chess player of all time';
var speed = 50;

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("flower").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

function myFunction() {
  location.replace("https://www.youtube.com/shorts/AQzpnqRRXPI")
}

function myFunctionv() {
  location.replace("https://www.youtube.com/shorts/sLts3YOYrWo")
}


function myFunctionj() {
  location.replace("https://www.youtube.com/shorts/T3gm60kgJss")
}

function myFunctioni() {
  location.replace("https://www.youtube.com/watch?v=JLB0p-1v2e8")
}
