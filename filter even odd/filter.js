const number = [] ;

function EvenOdd(){
    let a = document.getElementById("num").value ;
    number.push(a);

     let even = number.filter((x) => x % 2 == 0);
     document.getElementById("even").innerHTML ="This is even:" +even;

     let odd = number.filter((x) => x % 2 !== 0);
     document.getElementById("odd").innerHTML ="This is odd:" +odd;


}