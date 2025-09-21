const number = [] ;

function largesmall(){
    let x = document.getElementById("num").value ;
    number.push(x);

    let ascending = number.sort(function(a,b){return a-b});
    document.getElementById("list").innerHTML ="ascending:-" + JSON.stringify(ascending);

    let small = ascending[0];
    document.getElementById("small").innerHTML="small:-" +small;

    let large = ascending[ascending.length - 1];
    document.getElementById("large").innerHTML="large:-" +large;


}
