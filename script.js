let ipvalue = document.getElementsByClassName("userip")[0];

function one()
{
    ipvalue.innerHTML+="1";
}
function two()
{
    ipvalue.innerHTML+="2";
}
function three()
{
    ipvalue.innerHTML+="3";
}
function four()
{
    ipvalue.innerHTML+="4";
}
function five()
{
    ipvalue.innerHTML+="5";
}
function six()
{
    ipvalue.innerHTML+="6";
}
function seven()
{
    ipvalue.innerHTML+="7";
}
function eight()
{
    ipvalue.innerHTML+="8";
}
function nine()
{
    ipvalue.innerHTML+="9";
}
function zero()
{
    ipvalue.innerHTML+="0";
}

function add()
{
    ipvalue.innerHTML+="+";
}
function sub()
{
    ipvalue.innerHTML+="-";
}
function mul()
{
    ipvalue.innerHTML+="*";
}
function mod()
{
    ipvalue.innerHTML+="%";
}
function div()
{
    ipvalue.innerHTML+="/";
}
function pow()
{
    ipvalue.innerHTML+="^";
}




function submit()
{

    let ipvalue=document.getElementsByClassName("userip")[0].innerHTML;
    let operator=ipvalue.match(/[+\-*%^/]/)[0];

    let parts=ipvalue.split(operator);
    let num1=Number(parts[0]);
    let num2=Number(parts[1]);

    let op=document.getElementById("op");
    let result=0;
    if(operator=="+")
    {
        result=num1+num2;
        op.innerHTML=result;
    }
    else if(operator=="-")
    {
        result=num1-num2;
        op.innerHTML=result;
    }
    else if(operator=="*")
    {
        result=num1*num2;
        op.innerHTML=result;
    }
    else if(operator=="%")
    {
        result=num1%num2;
        op.innerHTML=result;
    }
    else if(operator=="/")
    {
        result=num1/num2;
        op.innerHTML=result;
    }
    else if(operator=="^")
    {
        result=num1**num2;
        op.innerHTML=result;
    }
}