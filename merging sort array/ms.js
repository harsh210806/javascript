const a = [20,12,45,85,63,95,18,21];
const b = [19,11,44,84,62,94,17,20];

function mergesort(){
    let merge = a.concat(b);
    let sorting = merge.sort(function(a,b){return a-b});

    document.getElementById("one").innerHTML ="merge and sort =" +JSON.stringify(sorting);

    

    
}