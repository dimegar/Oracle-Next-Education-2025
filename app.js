let secretNumber = 0;
let tries = 0; 
let raffledNumbers = [];
let maxNumber = 10;
// Función generalizada para modificar el HTML
function assignText(element,text){
    let elementHTML = document.querySelector(element);
    elementHTML.innerHTML = text;
    return;
}
//Button interaction.
console.log(secretNumber);
function verifyTry(){
    let usersNumber = parseInt(document.getElementById('userValue').value);
    if (usersNumber === secretNumber){
        assignText('p',`You found the number in ${tries} ${(tries === 1)?'try.' : 'tries.'}`);
        document.getElementById('reset').removeAttribute('disabled');
    }
    else{
        //The user didn't found the number
        if (usersNumber > secretNumber){
            assignText('p','The number is lower.');
        }
        else{
            assignText('p','The number is higher');
        }
        tries++;
        cleanbox();
    }
    
    return;
}
function generateSecretNumber() {
    let generatedNumber = Math.floor(Math.random()*maxNumber) + 1; 
    console.log(generatedNumber);
    console.log(raffledNumbers);
    //If all numbers are generated
    if (raffledNumbers.length == maxNumber){ 
        assignText('p','All numbers were generated.');
    }
    else{
    // If the generated number is in the list.
        if(raffledNumbers.includes(generatedNumber)){
        return generateSecretNumber();
        }
        else{
        raffledNumbers.push(generatedNumber);
        return generatedNumber;
    }
}
}

function cleanbox(){
    document.querySelector('#userValue').value ='';
}
function initialConditions(){
    console.log(secretNumber);
    assignText('h1',"Secret's number game");
    assignText('p',`Set a number between 1 to ${maxNumber}`);
    secretNumber = generateSecretNumber();
    tries = 1;
}
function resetGame() {
    //Clean the box
    cleanbox();
    //Let set initial message
    initialConditions();
    //Disable the button
    document.querySelector('#reset').setAttribute('disabled','true');
}
initialConditions();