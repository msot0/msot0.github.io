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
const taskbar= document.getElementById("taskbar");
const introModal= document.getElementById("intro-modal");
const introStart= document.getElementById("intro-start");
const helpModal= document.getElementById("help-modal");
const helpBtn= document.getElementById("help-btn");
const helpClose= document.getElementById("help-close");
const clearBtn= document.getElementById("clear-btn");
const confirmModal= document.getElementById("confirm-modal");
const confirmText= document.getElementById("confirm-text");
const confirmYes= document.getElementById("confirm-yes");
const confirmNo= document.getElementById("confirm-no");
const doneModal= document.getElementById("done-modal");
const doneMessage= document.getElementById("done-message");
const doneRestart= document.getElementById("done-restart");

// real popup digits needed//
const partLengths = [3,3,4];
//max popups on screen//
const maxPopups = 10;
// how often new popup appear ms//
const popupSpeed = 1500;
// MORE popups when you mess up//
const mistakePenalty = 2;

let popupTimer = null;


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
function startPopups() {
    if (popupTimer !== null) {
        return;
    }
showRandomPopup();
showRandomPopup();
showRandomPopup();
popupTimer = setInterval(showRandomPopup, popupSpeed);
}
//stop popups//
function stopPopups() {
    clearInterval(popupTimer);
    popupTimer = null;
}
//intro modal, popups start when u click lets go//
introStart.addEventListener("click", function () {
    introModal.classList.add("hidden");
    startPopups();
});
//help button//
helpBtn.addEventListener("click", function () {
    helpModal.classList.remove("hidden");
    helpClose.focus();
});
helpClose.addEventListener("click", function () {
    helpModal.classList.add("hidden");
});
//clear buttin hides all popups//
clearBtn.addEventListener("click", function () {
    popups.forEach(function (popup) {
        popup.classList.add("hidden");
    });
});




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
// mark popup as done and hide completely//
const popup = document.getElementById("real-popup-" + num);
  popup.classList.add("done");
  popup.classList.add("hidden");
//number is filled out so no more popups//
if (allPartsDone()) {
    stopPopups();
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
         for(let i=0; i< mistakePenalty; i++) {
            showRandomPopup();
         }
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
    const part1= document.getElementById("real-input-1").value;
    const part2= document.getElementById("real-input-2").value;
    const part3= document.getElementById("real-input-3").value;
confirmText.textContent = "Is ("+part1+") "+part2+"-"+part3+" the correct number?";
confirmModal.classList.remove("hidden");
confirmYes.focus();
})
//yes =done//
confirmYes.addEventListener("click", function () {
    confirmModal.classList.add("hidden");
    submitBtn.disabled= true;
    doneMessage.textContent = "Ur number is submitted. You entered your personal information into a public site! Idiot!";
    doneModal.classList.remove("hidden");
    doneRestart.focus();
});
//no =start the whole thing over//
confirmNo.addEventListener("click", function () {
    confirmModal.classList.add("hidden");
    for (let i = 1; i <= 3; i++) {
        document.getElementById("real-input-" + i).value = "";
        document.getElementById("real-popup-" + i).classList.remove("done");
    }
    cookieBanner.classList.remove("hidden");
    submitBtn.disabled= true;
    showMessage("Ugh. Fine. Start over then.");
    startPopups();
});
//do it again =reload page//
doneRestart.addEventListener("click", function () {
    location.reload();
});
function moveToRandomSpot(popup) {
  const maxLeft = window.innerWidth - popup.offsetWidth;
    const maxTop = window.innerHeight - taskbar.offsetHeight - popup.offsetHeight;

  popup.style.right = "auto";
  popup.style.left = Math.floor(Math.random() * Math.max(maxLeft, 0)) + "px";
  popup.style.top = Math.floor(Math.random() * Math.max(maxTop, 0)) + "px";
}