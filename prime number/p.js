function prime(){
    let x = document.getElementById("num1").value ;
    let flag = true

    for (let i = 2; i<x; i++){
        if (x % i == 0){
            flag = false
        }
    }

    if (flag == true){
        document.getElementById("hm").innerHTML ="it is prime number."
    }else{
        document.getElementById("hm").innerHTML ="it is not prime number"
    }
    
    }






