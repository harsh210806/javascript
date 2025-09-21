function add(){
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a + b ;

    document.getElementById("res").innerHTML="Addition of two Numbers:-" + c ;

}

function subtraction(){
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a - b ;

    document.getElementById("minus").innerHTML="Subtractionof two Numbers:-" + c ;
}

function multiplication(){
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a * b ;

    document.getElementById("gunakar").innerHTML="multiplication two Numbers:-" + c ;
}

function divison(){
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a  / b ; 

    document.getElementById("bhagakar").innerHTML="divison two Numbers:-"+c;
}
