const moodStone = document.getElementById("mood-stone");
const colorMap = new Map([
    [0, "red"], 
    [1, "orange"],
    [2, "yellow"], 
    [3, "green"],
    [4, "blue"], 
    [5, "#4169e1"],
    [6, "#00008b"], 
    [7, "purple"],
    [8, "black"]
]);

function changeColor() {
    let randomNumber = Math.floor(Math.random() * 9);
    let randomColor = colorMap.get(randomNumber);
    moodStone.style.backgroundColor = randomColor;
}
