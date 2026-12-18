const iconsarray=[
    { 
        name:'fire',
        icon:'<i class="fa-solid fa-fire"></i>'
    },
    {
       name:'tree',
       icon:'<i class="fa-solid fa-tree"></i>'
    },
    {
        name:'mountain',
       icon:'<i class="fa-solid fa-mountain-sun"></i>'
    },
    {
        name:'water',
        icon:'<i class="fa-regular fa-water"></i>'
    },
    {
        name:'cloud',
        icon:'<i class="fa-solid fa-cloud-sun"></i>'
    },
    {
        name:'volcano',
        icon:'<i class="fa-solid fa-volcano"></i>'
    },
    {
        name:'feather',
        icon:'<i class="fa-solid fa-feather-pointed"></i>'
    },
    {
        name:'bug',
        icon:'<i class="fa-solid fa-bug"></i>'
    },
    { 
        name:'fire',
        icon:'<i class="fa-solid fa-fire"></i>'
    },
    {
       name:'tree',
       icon:'<i class="fa-solid fa-tree"></i>'
    },
    {
        name:'mountain',
       icon:'<i class="fa-solid fa-mountain-sun"></i>'
    },
    {
        name:'water',
        icon:'<i class="fa-regular fa-water"></i>'
    },
    {
        name:'cloud',
        icon:'<i class="fa-solid fa-cloud-sun"></i>'
    },
    {
        name:'volcano',
        icon:'<i class="fa-solid fa-volcano"></i>'
    },
    {
        name:'feather',
        icon:'<i class="fa-solid fa-feather-pointed"></i>'
    },
    {
        name:'bug',
        icon:'<i class="fa-solid fa-bug"></i>'
    }

]
// adding a timer
let timerdisplay =document.getElementById('timer');
let timeleft=60;
let timeinterval;
let gameended=false;

shufflecard();
const gameboard = document.getElementById('gameboard');
displaycards();
let fliparray=[];
let movedpairs=0;

// console.log(iconsarray)
//math.random()-> genertes a no btwn 0 and 1 and then we muliply it by (i+1) to get a num btwn 0 and i (inclusive).
function shufflecard(){
    for(let i=iconsarray.length-1;i>=0;i--){
        const randIndex=Math.floor(Math.random()*(i+1));
        [iconsarray[i],iconsarray[randIndex]]=[iconsarray[randIndex],iconsarray[i]];
    }
}

function displaycards(){
    iconsarray.forEach((curr,index,arr)=>{
       const card = document.createElement('div');
       card.setAttribute('id',index);
       card.classList.add('cardback');
       card.classList.add('Active');
       gameboard.append(card);
       card.addEventListener('click',flipcard);
    })
}

function flipcard(){
    if(gameended){
        return;
    }
    if(fliparray.length<2 && this.classList.contains('Active')){
        if(!timeinterval){
            starttimer();
        }
    fliparray.push(this);
    let cardid=this.getAttribute('id');
    this.classList.remove('cardback');
    this.innerHTML= iconsarray[cardid].icon;
       if(fliparray.length==2){
        setTimeout(checkmatch,1000);
     }
    }
}
//check match if the cards are same removes them else flip the cards to back 
function checkmatch(){
    const cardid1=fliparray[0].getAttribute('id');
    const cardid2 = fliparray[1].getAttribute('id');
    if(iconsarray[cardid1].name===iconsarray[cardid2].name){
        fliparray[0].style.border='none';
        fliparray[0].innerHTML='';
        fliparray[0].style.backgroundColor='black';
        fliparray[0].classList.remove('Active');
         fliparray[1].classList.remove('Active');
        fliparray[1].style.border='none';
        fliparray[1].innerHTML='';
        fliparray[1].style.backgroundColor='black';
        movedpairs++;

        gameover();
    }
    else{
         fliparray.forEach((curr,index,arr)=>{
            curr.innerHTML='';
            curr.classList.add('cardback');
        })
    }

    fliparray=[];
}

function gameover(){
    if(movedpairs===iconsarray.length/2){
        clearInterval(timeinterval);
        gameended=true;
        
        while(gameboard.firstChild){
            gameboard.removeChild(gameboard.firstChild);
        }
        gameboard.innerHTML='CONGRATULATIONS ! YOU WON';
        
        gameboard.classList.remove('game');
        gameboard.classList.add('won');
        confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 }
});
        
    }
}

function starttimer(){
    timeinterval=setInterval(()=>{
       timeleft--;
       if(timeleft<10){
        timerdisplay.style.backgroundColor='red';
       }
       timerdisplay.innerHTML=`Time:${timeleft}`;
       if(timeleft==0){
        gameended=true;
        clearInterval(timeinterval);
        gameboard.innerHTML='YOU LOST';
        gameboard.classList.remove('game');
        gameboard.classList.add('lost');
       }
    },1000)
}

