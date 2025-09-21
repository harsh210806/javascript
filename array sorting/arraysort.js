const array = [] ;

function sorting(){
    let x = document.getElementById("num").value ;
    array.push(x);
    document.getElementById("list").innerHTML ="list of numbers = " +array;

    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML ="ascending is = " +ascending;
    let decending = array.sort(function(a,b){return b-a});
    document.getElementById("decending").innerHTML ="decending is = " +decending;

}