const numbers = [] ;

function sorting(){

    let x = document.getElementById("num").value ;
    numbers.push(x);
    document.getElementById("list").innerHTML="List of numbers:" +numbers;

    let ascending = numbers.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML="list of ascending" +ascending;
    let decending = numbers.sort(function(a,b){return b-a});
    document.getElementById("descending").innerHTML="list of decending" +decending;





}

