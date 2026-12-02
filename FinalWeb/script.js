const popups= document.querySelectorAll('.popup');
const closeButtons= document.querySelectorAll(".popup-close");
const fakeButtons= document.querySelectorAll(".popup-fake .btn");
const alertBox= document.getElementById("alert-box");
const alertMessage= document.getElementById("alert-message");
const alertOk= document.getElementById("alert-ok");
const cookieBanner= document.getElementById("cookie-banner");
const cookieAccept= document.getElementById("cookie-accept");
const cookieReject= document.getElementById("cookie-reject");
const submitBtn= document.getElementById("submit-btn");
const desktop= document.getElementById("desktop");

// real popup digits needed//
const partLengths = [3,3,4];
//max popups on screen//
const maxPopups = 6;
// alert message funct//
function showMessage(text) {
    alertMessage.textContent = text;
    alertBox.classList.remove("hidden");
    alertOk.focus();
}
alertOk.addEventListener("click", function () {
    alertBox.classList.add("hidden");
});
// close button funct//
closeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const popup= button.closest(".popup");
        popup.classList.add("hidden");
    });
});
// show popup//
function countVisible() {
    let count= 0;
    popups.forEach(function (popup) {
        if (!popup.classList.contains("hidden")) {
            count++;
        }
    });
    return count;
}
function showRandomPopup() {
    if (countVisible() >= maxPopups) {
        return;
    }}
// list of popups hidden + unifinished//
const choices= [];
popups.forEach(function (popup) {
    if (popup.classList.contains("hidden")) {
        choices.push(popup);
    }
});

if (choices.length === 0) {
    return;
}
 const randomIndex = Math.floor(Math.random() * choices.length);
  const pick = choices[randomIndex];
  pick.classList.remove("hidden");
  moveToRandomSpot(pick);

//show 3 right away, then a new one every 2.5 seconds//
showRandomPopup();
showRandomPopup();
showRandomPopup();
let popupTimer = setInterval(showRandomPopup, 2500);

//real popups//
function onlyNumbers(text) {
    for (let i=0; i<text.length; i++) {
        if(!"0123456789".includes(text[i])) {
            return false;
        }
    }
    return true;
}

function allPartsDone(){
    return document.querySelectorAll(".popup-real.done").length === 3;
}
function savePart(num) {
    const input = document.getElementsById("real-input-" + num);
    const digits = input.value.trim();
    const needed = partLengths[num - 1];

    if (digits.length !== needed || !onlyNumbers(digits)) {
        showMessage("Errrrr youre missing" + needed + "digits! Numbers are hard.");
        return;
    }
//digits to taskbar//
document.getElementById("display-part-" + num).textContent = digits;
// mark popup as done and hide completely//
const popup = document.getElementById("real-popup-" + num);
  popup.classList.add("done");
  popup.classList.add("hidden");
//number is filled out so no more popups//
if (allPartsDone()) {
    clearInterval(popupTimer);
}
}
