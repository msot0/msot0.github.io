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
    }
// list of popups hidden + unifinished//
const choices= [];
popups.forEach(function (popup) {
   if (popup.classList.contains("hidden") && !popup.classList.contains("done")) {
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
}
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
    const input = document.getElementById("real-input-" + num);
    const digits = input.value.trim();
    const needed = partLengths[num - 1];

    if (digits.length !== needed || !onlyNumbers(digits)) {
        showMessage("Errrrr you need exactly " + needed + " digits! Numbers are hard.");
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
for (let i = 1; i <= 3; i++) {
    const button = document.getElementById("real-btn-"+i);
    button.addEventListener("click", function () {
        savePart(i);
    }); }
//fake popups//
fakeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const input = button.closest(".popup").querySelector("input");
        input.value= "";
        showMessage("Thanks for signing up for 1,000,000 email a day! Dummy!");
        }); 
    });
//cookie banner +submit//
function tryCookies() {
    if (!allPartsDone() || countVisible() >0) {
        showMessage("Finish putting in ur number and close ALLL the pop-ups before you decide about cookies");
    return;
    }
    cookieBanner.classList.add("hidden");
    submitBtn.disabled= false;
}
cookieAccept.addEventListener("click", tryCookies);
cookieReject.addEventListener("click", tryCookies);
submitBtn.addEventListener("click", function(){
    const part1= document.getElementById("display-part-1").textContent;
    const part2= document.getElementById("display-part-2").textContent;
    const part3= document.getElementById("display-part-3").textContent;
showMessage("Success!! ("+part1+") "+part2+"-"+part3+" is submitted. You entered your personal information into a public site! Idiot!");
submitBtn.disabled= true;
})
function moveToRandomSpot(popup) {
  const maxLeft = desktop.clientWidth - popup.offsetWidth;
  const maxTop = desktop.clientHeight - popup.offsetHeight - 240;

  popup.style.right = "auto";
  popup.style.left = Math.floor(Math.random() * Math.max(maxLeft, 0)) + "px";
  popup.style.top = (200 + Math.floor(Math.random() * Math.max(maxTop - 200, 0))) + "px";
}