let numbers = document.querySelectorAll('.num1')
let display = document.querySelector('.num h4')
let icons = document.querySelectorAll('.icon')
let clear = document.querySelector('.clear')
let addMinus = document.querySelector('.Acc')
let foiz = document.querySelector('.foiz')
let ravno = document.querySelector('.ravno')
let numOne = 0
let numtwo = 0
let amal = ''
numbers.forEach((number, index) => [
    number.addEventListener('click', (e) => {
        display.textContent == '0'
            ? display.textContent = +display.textContent + +number.textContent
            : display.textContent = display.textContent + number.textContent
    })
])
icons.forEach((icon, indx) => {
    icon.addEventListener('click', () => {
        numOne = display.textContent
        display.textContent = 0
        amal = icon.textContent
    })

})

const Result = function () {
    numtwo = display.textContent
    switch (amal) {
        case '+': display.textContent = +numOne + numtwo; break;
        case '-': display.textContent = +numOne - numtwo; break;
        case '*': display.textContent = +numOne * numtwo; break;
        case '/': display.textContent = +numOne / numtwo; break;
    }
}
ravno.addEventListener('click', (e) => {
    Result()
})



addMinus.addEventListener('click', () => {
    display.textContent *= (-1)
})
foiz.addEventListener('click', () => {
    display.textContent *= 0.01
})
clear.addEventListener('click', () => {
    display.textContent = 0
})
window.addEventListener('keydown', (e) => {
    if(e.key == 'Escape'){
        display.textContent = 0
    }
    if(e.key >= 0){
        display.textContent == '0'
        ? display.textContent = +display.textContent + +e.key
        : display.textContent = display.textContent + e.key
    }
    if(e.key == '+' || e.key == '-' || e.key == '*' || e.key == '/'){
        numOne = display.textContent
        display.textContent = 0
        amal = e.key
    }
    if(e.key == "Enter"){
        Result()
    }
    if (e.key == "Backspace"){
        display.textContent = display.textContent.slice(0,display.textContent.length -1)
    }
})

