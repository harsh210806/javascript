function pallindrome(){
    let name = document.getElementById("number").value ;
    let reverse = name.split("").reverse().join("") ;

    if (name == reverse){
        document.getElementById("mh").innerHTML ="this is pallindrome"
    }else{
        document.getElementById("mh").innerHTML ="this is not pallindrome"
    }
    }
