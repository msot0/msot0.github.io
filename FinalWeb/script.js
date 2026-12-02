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

const partLengths = [3,3,4];
const maxPopups = 6;

function showMessage(text) {
    alertMessage.textContent = text;
    alertBox.classList.remove("hidden");
    alertOk.focus();
}
alertOk.addEventListener("click", function () {
    alertBox.classList.add("hidden");
});
