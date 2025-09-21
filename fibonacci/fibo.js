function fibonacci() {
    let num = document.getElementById("num1").value;
    let a = 0
    let b = 1
    let c;
    let seq = [0, 1]

    for (let i = 2; i < num; i++) {
        c = a + b;
        seq.push(c)
        a = b
        b = c
    }

    document.getElementById("hm").innerHTML = "fibonacci series is:-" + JSON.stringify(seq);


}