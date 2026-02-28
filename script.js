function insert(number){
    let num = document.querySelector(".input").innerHTML;
    document.querySelector(".input").innerHTML = num + number
}

function clean(){
    document.querySelector(".input").innerHTML = "";
}

function back(){
    let result = document.querySelector(".input").innerHTML;
    document.querySelector(".input").innerHTML = result.substring(0, result.length -1);
}

function calculate(){  

    let result = document.querySelector(".input").innerHTML;  
    document.querySelector(".input").innerHTML = eval(result);
   
}
function theme(){
    let tema = document.querySelector(".tema").innerHTML;  
    document.body.style.background = "linear-gradient( rgb(7, 0, 8), rgb(25, 31, 92))";
  
}
