const computer_choice_container=document.getElementById('computer_choice');
const user_choice_container=document.getElementById('user_choice');
const resultat_container=document.getElementById('resultat');
const choices=document.querySelectorAll('button')
let user_choice;
let computer_choice;
let resultat;

choices.forEach(choice => choice.addEventListener('click',(e)=>{
    user_choice=e.target.id;
    user_choice_container.innerHTML='<img src="'+user_choice+'.png">';
    generate_computer_choice();
    verification();
}));

function generate_computer_choice(){
    random=Math.floor(Math.random()*3)+1;
    if(random===1){
        computer_choice="pierre";
    }
    if(random===2){
        computer_choice="papier";
    }
    if(random===3){
        computer_choice="ciseaux";
    }
    computer_choice_container.innerHTML='<img src="'+computer_choice+'.png">';
}

function verification(){
    if(user_choice==computer_choice){
        resultat="Egalité !";
    }
    if(user_choice=="pierre" && computer_choice=="papier"){
        resultat="Perdu !";
    }
    if(user_choice=="papier" && computer_choice=="ciseaux"){
        resultat="Perdu !";
    }
    if(user_choice=="ciseaux" && computer_choice=="pierre"){
        resultat="Perdu !";
    }
    if(user_choice=="pierre" && computer_choice=="ciseaux"){
        resultat="Gagné !";
    }
    if(user_choice=="papier" && computer_choice=="pierre"){
        resultat="Gagné !";
    }
    if(user_choice=="ciseaux" && computer_choice=="papier"){
        resultat="Gagné !";
    }
    resultat_container.innerHTML=resultat;
}