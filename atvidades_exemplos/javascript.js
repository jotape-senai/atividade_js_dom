function darkMode() {
    let element = document.body;
    let content = document.getElementById("darkModetext");
    element.className = "dark-mode";
    content.innerText = "Dark Mode Ativado"
}

function lightMode() {
    let element = document.body;
    let content = document.getElementById("darkModetext");
    element.className = "light-mode";
    content.innerText = "Light Mode Ativado"
}