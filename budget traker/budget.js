function BT() {
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;

    let type;
    if (amount > 0) {
        type = "income"
    } else {
        type = "expense"
    }

    let Tr = JSON.parse(localStorage.getItem("items"))
    if (Tr == null) {
        Tr = [];
    }

    Tr.push({
        name: name,
        amount: amount,
        type: type
    });

    localStorage.setItem("items", JSON.stringify(Tr))

    let total = 0;
    let income = 0;
    let expense = 0;

    Tr.forEach(x => {
        total += parseInt(x.amount);
        if(x.type == "income"){
           income += parseInt(x.amount);  
        }else{
             expense += parseInt(x.amount);
        }
    });

    document.getElementById("t").innerHTML = total;
    document.getElementById("i").innerHTML = income;
    document.getElementById("e").innerHTML = expense;

    let list = document.getElementById("ul");
    let li = document.createElement("li");
    li.classList.add("li")
    let text = document.createTextNode(name + " " + amount)

    li.appendChild(text)
    list.appendChild(li)


}