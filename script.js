
console.log('JS connected');



function openBackLog(backLog) {
    const list = document.querySelectorAll(".Tab");

    list.forEach(Tab => {
        Tab.style.display = "none";
    });

    document.getElementById(backLog).style.display = "block";
}