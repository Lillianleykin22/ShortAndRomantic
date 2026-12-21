let player1 = "";
let player2 = "";
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(function (screen) {
        screen.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

function startGame() {
    let name1 = document.querySelector("#name1").value.trim();
    let name2 = document.querySelector("#name2").value.trim();
    if (name1 === "" || name2 === "") {
        alert("נא למלא שני שמות");
        return;
    }
    player1 = name1;
    player2 = name2;
    showScreen("menu");
}

document.getElementById("startBtn").addEventListener("click", startGame);