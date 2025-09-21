const number = [];

function mapping() {
    let x = document.getElementById("num").value;
    number.push(x);
    document.getElementById("one").innerHTML = "number is =" + number

    let double = number.map((x) => x * 2)
    document.getElementById("two").innerHTML = "double is =" + double

}