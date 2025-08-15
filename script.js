let milsec=0;
let sec=0;
let min=0;

let timerIdEle=document.getElementById("timerId");
let interval=null;
function startTimer()
{
    interval=setInterval(function(){
        milsec+=100;
        timerIdEle.innerText=`${min>=10?"":"0"}${min} : ${sec>=10?"":"0"}${sec} : ${milsec}`
        if(milsec>=1000)
        {
            sec++;
            milsec=0;
        }
        if(sec>=60)
        {
            min++;
            sec=0;
        }
    },100)
}
function stopTimer(){
    clearInterval(interval)
}
function reset()
{
    clearInterval(interval)
    milsec=0;
    sec=0;
    min=0;
    timerIdEle.innerText = `00 : 00 : 00`
}
let text ="My name is Vyshu";
let flag=false;
let enteredTextEle = document.getElementById("enteredText")
function check()
{
    if(flag==false)
    {
        startTimer();
        flag=true;
    }
    let enteredText = enteredTextEle.value;
    let ind = enteredText.length-1;
    console.log(enteredText[ind])

    if(enteredText[ind] == text[ind])
    {
        enteredTextEle.style.backgroundColor="green"
    }
    else{
        enteredTextEle.style.backgroundColor = "red"
    }
    if(text.length==enteredText.length && text==enteredText)
    {
        enteredTextEle.style.backgroundColor = "blue"
        stopTimer();
    }
}






        




