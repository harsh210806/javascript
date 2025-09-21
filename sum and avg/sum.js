const array = [];

function Sumaverage(){
    let x = document.getElementById("num").value ;
    array.push(x);
    document.getElementById("list").innerHTML ="list of Numbers =" +array;

    let sum = 0;
    for (let i=0; i<array.length; i++){
        sum += parseInt(array[i]);
    }

    document.getElementById("sum").innerHTML ="sum of Numbers =" +sum;

    let avg = sum/array.length ;
    document.getElementById("avg").innerHTML ="average of Numbers =" +avg;
}