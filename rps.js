let Rock= document.querySelector('#Rock');
let Paper= document.querySelector('#Paper');
let Scissor= document.querySelector('#Scissors');
let options= document.querySelectorAll('.option');
let msg= document.querySelector('.msg');

let you=0;
let youPara= document.querySelector('#you');
let comp=0;
let compPara= document.querySelector('#comp');


const genCompChoice = () => {
    const choices= ["Rock", "Paper", "Scissors"];  //since random no. can be generated, not string, therefore stored in array
    const randIdx = Math.floor(Math.random()*3);
    return choices[randIdx];

}


const draw = () =>{
    msg.classList.add('msg');
    msg.classList.remove('lose');
    msg.classList.remove('win');
    msg.innerText= "It's a Draw! Play again.";
}

const showScore = () => {
    youPara.innerText= `${you}`;
    compPara.innerText= `${comp}`;
}

const showWinner= (userWin, youOption, compOption) => {
    if(userWin){
            msg.classList.add('win');
            msg.classList.remove('lose');
            msg.classList.remove('msg');
            msg.innerText= `You win! Your ${youOption} beats ${compOption}`;
            you++;
        }else{
            msg.classList.add('lose');
            msg.classList.remove('win');
            msg.classList.remove('msg');
            msg.innerText= `Comp wins! ${compOption} beats your ${youOption}`;
            comp++;
        }
        showScore();
}

const playGame = (youOption) =>{
    const compOption= genCompChoice();

    if(youOption === compOption){
        draw();
    }else{
        let userWin= true;
        if(youOption === "Rock"){
            if(compOption === "Paper"){
                userWin= false;
            }
        }else if(youOption === "Paper"){
            if(compOption === "Scissors"){
                userWin=false;
            }
        }else{
            userWin = compOption==="Rock" ? false:true ;
        }

        showWinner(userWin, youOption, compOption);
    }
}

options.forEach((option) => {
    option.addEventListener("click", ()=> {
        const youOption= option.getAttribute("id")
        playGame(youOption);
    });
});
