var text = document.getElementById("text");
var btnText = document.getElementById("btnText");
var btnBg = document.getElementById("btnBg");

btnText.onclick = function () {
    text.textContent = text.textContent === "Привет" ? "Как дела" : "Привет";
};

btnBg.onclick = function () {
    document.body.style.background =
        document.body.style.background === "lightgray"
            ? "white"
            : "lightgray";
};
