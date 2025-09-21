const a = [10,15,17,20,25,74,63];
const b = [21,23,85,10,87,74,52,3,74];


function intersection() {
    let intersection = a.filter((x)=>b.includes(x) ) ;
    document.getElementById("one").innerHTML ="common number is=" +intersection;   
}



