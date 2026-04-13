
let passward = "";
let passwardCount = 15;
let checkcount = 1;

const slideBar = document.querySelector('.slideBar');
const lengthCount = document.querySelector('.Length-Count');

slidevalchange();

function slidevalchange(){
    lengthCount.textContent=passwardCount;
    slideBar.value = passwardCount;
    const min = slideBar.min;
    const max = slideBar.max;
    const val = slideBar.value;

    const percent = ((val - min) / (max - min)) * 100;

    slideBar.style.background = `linear-gradient(
        to right,
        #008d59 0%,
        #008d59 ${percent}%,
        #ccc ${percent}%,
        #ccc 100%
    )`;
}

const Indicator = document.querySelector('#StrIndecator');
function setIndicator(color){
    Indicator.style.backgroundColor=color;
    Indicator.style.boxShadow=`0 0 10px ${color}`;
}
setIndicator('gray');

function getRndmInteger(min,max){
 return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRndmNum(){
    return getRndmInteger(0,9);
}
function getRndmUpper(){
    return String.fromCharCode(getRndmInteger(65,90));
}
function getRndmLower(){
    return String.fromCharCode(getRndmInteger(97,122));
}
let SpecialCharArr=["!","@","#","$","[","]","{","}","<",">","?","%","^","&","*","(",")","-","+","=","~","/",":",";",".",","];
function getRndmSpecial(){
    return SpecialCharArr[getRndmInteger(0,SpecialCharArr.length-1)];
}

slideBar.addEventListener('input',(e)=>{
    passwardCount= e.target.value;
    slidevalchange();
})

//Checkboxs
const NumberCb = document.getElementById("number");
const UpperCb = document.getElementById("upercase");
const LowerCb = document.getElementById("lowercase");
const SpecialCb = document.getElementById("symbols");
//StrengthCaclculatioin
function StregthCalc(){
    let numCheck = false;
    let uppcheck = false;
    let lowcheck = false;
    let specialcheck = false;
    
    if (UpperCb.checked) uppcheck = true;
    if (LowerCb.checked) lowcheck = true;
    if (NumberCb.checked) numCheck = true;
    if (SpecialCb.checked ) specialcheck = true;

    if( passwardCount >8 && checkcount>3 ) return setIndicator("green");

    else if( passwardCount >5 && checkcount>=2) return setIndicator("yellow");

    else{
        return setIndicator("red");
    }
}
let inparr = document.querySelectorAll("input[type = 'checkbox']");

function checkCounter(){
    checkcount = 0;
    for(let i = 0; i<inparr.length;i++){
        if(inparr[i].checked) checkcount++;
    }
    if(passwardCount<checkcount){
        passwardCount =checkcount;
        slidevalchange();
    }
}
 for(let i = 0 ; i < inparr.length; i++){
    inparr[i].addEventListener('change',checkCounter);
 }

 //copy to clipboard
 const passwardDisplay = document.getElementById('passField');
 const copy_note = document.querySelector('[copy-note]');
 async function copytoClip(){
    try{
        await navigator.clipboard.writeText(passwardDisplay.value);
        copy_note.innerText = "Copied";
    }
    catch(e){
        copy_note.textContent="failed";
    }
    copy_note.classList.add("active");
    setTimeout(() => {
        copy_note.classList.remove('active');
    }, 2000);
 }

let copy_icon = document.getElementById('copyIcon');
copy_icon.addEventListener('click',()=>{
    if(passwardDisplay.value!==""){
        copytoClip();
    }
})

function shuffleArray(arr) {
                let copy = [...arr];
                for (let i = copy.length - 1; i > 0; i--) {
                    let j = Math.floor(Math.random() * (i + 1));
                    [copy[i], copy[j]] = [copy[j], copy[i]];
                }
                return copy;
        }
const GenPassBtn = document.getElementById('GenPassBtn');
GenPassBtn.addEventListener('click',()=>{
    passward="";
    if(passwardCount<checkcount){
        passwardCount=checkcount;
        slidevalchange();
    }
    if(checkcount>0){
        let funcArr =[];
        if(UpperCb.checked) funcArr.push(getRndmUpper);
        if(LowerCb.checked) funcArr.push(getRndmLower);
        if(NumberCb.checked) funcArr.push(getRndmNum);
        if(SpecialCb.checked) funcArr.push(getRndmSpecial);
        
        funcArr.forEach((tick)=>passward+=tick());
        
        for(let i = checkcount+1;i<=passwardCount;i++){
            passward+=funcArr[getRndmInteger(0,funcArr.length-1)]();
        }
        let Arr = Array.from(passward);
        
        Arr = shuffleArray(Arr);
        
        passward = Arr.join("");
        
        passwardDisplay.value = passward;
        console.log(passwardDisplay.textContent);
        StregthCalc();
    }
    else{
        alert("Please select atleast one option..");
    }
})