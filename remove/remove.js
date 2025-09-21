const value = [];

function remove(){
    let x = document.getElementById("name").value ;
    value.push(x);

    let duplicate = [...new Set(value)]
    document.getElementById("one").innerHTML =" After duplicate remove: " +duplicate;
    
}