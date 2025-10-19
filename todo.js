let gameseq=[];
let userseq=[];
let btns=["yellow","red","purple","green"];

let started=false;
let level=0;


let h2=document.querySelector("h2");



document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;

        levelup();
    }
});





function btnFlash(btn){
    btn.classList.add("flash");

    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}


function userFlash(btn){
    btn.classList.add("userFlash");

    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

function check(idx){
    let ind=level-1;

    if(userseq[idx]==gameseq[idx]){
       if(userseq.length==gameseq.length){
       setTimeout(levelup,1000);
       }
    }
    else{
        h2.innerHTML=`Game Over! Your Score was<b> ${level} Press any Key to Start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";


        },150);
        reset();
    }

}


function buttonpress(){
    console.log("this");
    let btn =this;
    userFlash(btn);


    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);

    check(userseq-1);

}


let allbtn=document.querySelectorAll(".btn");
allbtn.forEach(function(btn){
    btn.addEventListener("click",buttonpress);
});

function levelup(){

    userseq=[];
    level++;

    h2.innerText=`Level ${level}`;

    let randidx=Math.floor(Math.random()*3);
    let rancolor=btns[randidx];
    let randbtn=document.querySelector(`.${rancolor}`);
    btnFlash(randbtn);

    gameseq.push(rancolor);

    

}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}

