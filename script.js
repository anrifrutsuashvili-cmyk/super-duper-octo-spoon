const score = 91;



if (score > 90) {
    console.log("შესანიშნავი შედეგია! A")
} else if (score > 70) {
    console.log("კარგია! B")
} else if (score >= 50) {
    console.log("დამაკმაყოფილებელია! C")
} else if (score < 50) {
    console.log("სამწუხაროდ, ვერ ჩააბარე.")
}
const temp = 55

if (temp < 0) {
    console.log("ძალიან ცივა, ყინავს!");
} else if (temp >= 0 && temp <= 25) {
    console.log("სასიამოვნო ამინდია.");
} else if (temp > 25) {
    console.log("ცხელა!");
}

document.querySelector("title")


addEventListener("click", function() {
    document.querySelector(".color.Btn").style.backgroundColor = "red";
})
const toggleBtn = document.querySelector('.toggleBtn');
const secretText = document.querySelector('.secretText');


toggleBtn.addEventListener('click', function() {
    if (secretText.style.display === "none") {
        secretText.style.display = "block";
        toggleBtn.textContent = "დამალე ტექსტი";
    } else {
        secretText.style.display = "none";
        toggleBtn.textContent = "აჩვენე ტექსტი";
    }
});
