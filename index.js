const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


let pass1EL = document.getElementById("pass1")
let pass2EL = document.getElementById("pass2")

var numberCB = document.getElementById("number")
let alphabeticCB = document.getElementById("alphabetic")
let numberInputCB = document.getElementById("numberInput")

function generate() {

    let hasNumber = numberCB.checked 
    let hasAlphabet = alphabeticCB.checked 
    let count =  numberInputCB.value
    
    let password1 = ""
    for(let i = 0; i < count; i++) {
        password1 += getRandomCharacter(hasNumber, hasAlphabet)
    }

    let password2 = ""
    for(let i = 0; i < count; i++) {
        password2 += getRandomCharacter(hasNumber, hasAlphabet)
    }

    pass1EL.textContent= password1
    pass2EL.textContent = password2
}

function getRandomCharacter(hasNumber, hasAlphabet) {

    
    while(true){
        let i = Math.floor(Math.random() * characters.length)
        // console.log("index: " + i);
        let str = characters[i]

        if(!hasNumber && isStringInteger(str)){
            console.log("give up number:" + str)
            continue
        }

        if(!hasAlphabet && isStringAlphabet(str)){
            console.log("give up alphabet:" + str)
            continue
        }

        return str
    } 
}

function preventKeyboardInput(event) {
    event.preventDefault();
}

function isStringInteger(str) {
    const num = Number(str)
    return Number.isInteger(num)
}

function isStringAlphabet(str) {
    return /^[A-Za-z]+$/.test(str)
}