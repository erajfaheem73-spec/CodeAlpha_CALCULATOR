
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let currentInput = "";
let resultDisplayed = false;


buttons.forEach(button=>{
    button.addEventListener("click", ()=>{
        const value = button.getAttribute("data-value");

        if(value === "C"){
            currentInput = "";
            display.textContent = "0";
        } else if(value === "←"){
            currentInput = currentInput.slice(0,-1);
            display.textContent = currentInput || "0";
        } else if(value === "="){
            try{
                currentInput = eval(currentInput).toString();
                display.textContent = currentInput;
                resultDisplayed = true;
            } catch(e){
                display.textContent = "Error";
                currentInput = "";
            }
        } else {
            if(resultDisplayed && "0123456789.".includes(value)){
                currentInput = value;
                resultDisplayed = false;
            } else {
                currentInput += value;
            }
            display.textContent = currentInput;
        }
    });
});


document.addEventListener("keydown", (e)=>{
    if("0123456789/*-+.".includes(e.key)){
        document.querySelector(`button[data-value="${e.key}"]`)?.click();
    } else if(e.key === "Enter"){
        document.querySelector(`button[data-value="="]`).click();
    } else if(e.key === "Backspace"){
        document.querySelector(`button[data-value="←"]`).click();
    } else if(e.key.toLowerCase() === "c"){
        document.querySelector(`button[data-value="C"]`).click();
    }
});
