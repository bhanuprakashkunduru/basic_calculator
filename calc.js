let expressionElement=document.getElementById("inputExpression");
function btn1()
{
    expressionElement.textContent+="1";
}
function btn2()
{
    expressionElement.textContent+="2";
}
function btn3()
{
    expressionElement.textContent+="3";
}
function btn4()
{
    expressionElement.textContent+="4";
}
function btn5()
{
    expressionElement.textContent+="5";
}
function btn6()
{
    expressionElement.textContent+="6";
}
function btn7()
{
    expressionElement.textContent+="7";
}
function btn8()
{
    expressionElement.textContent+="8";
}
function btn9()
{
    expressionElement.textContent+="9";
}
function btnAdd()
{
    expressionElement.textContent+="+";
}
function btn0()
{
    expressionElement.textContent+="0";
}
function btnSub()
{
    expressionElement.textContent+="-";
}
function btnMul()
{
    expressionElement.textContent+="*";
}
function btnAns()
{
    expressionElement.textContent=eval(expressionElement.textContent);
}
function btnDiv()
{
    expressionElement.textContent+="/";
}
function btnBracOpen()
{
    expressionElement.textContent+="(";
}
function btnClear()
{
    expressionElement.textContent="";
}
function btnBracClose()
{
    expressionElement.textContent+=")";
}


