function cel(){
   let c =  document.getElementById("harsh").value ;
   let f =  (c * 9/5) + 32 ;
   document.getElementById("mehta").value =f;

}

function fah(){
    let f = document.getElementById("mehta").value ;
    let c =  (f - 32) * 5/9 ;
    document.getElementById("harsh").value  =c;

}