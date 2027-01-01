
console.log('hi');



function openbackLog(backLog,clickedButton) {
    const list = document.querySelectorAll(".Tab");
    const buttons = document.querySelectorAll(".tab-button");

    list.forEach(Tab => {
        Tab.style.display = "none";
    });
    
    buttons.forEach(button => {
        button.classList.remove("active");
    });
    document.getElementById(backLog).style.display = "flex";
    clickedButton.classList.add("active")
}

// clicks tab_button at load.
document.querySelector(".tab-button").click()