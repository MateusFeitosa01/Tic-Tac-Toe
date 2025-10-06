const cellElements = document.querySelectorAll("[mm-cel]");
const jogo = document.querySelector("[mm-jogo]")
const winningMessageText = document.querySelector("[mm-winning-message-text]");
const winningMessage = document.querySelector("[mm-winning-message]")
const restartButton = document.querySelector("[mm-restart-button]")

let isCircleTurn;

const winningCombinations = [
    [0, 1, 2],
    [0, 4, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8]
]

const startGame = () =>{
    for(const cell of cellElements){
        cell.classList.remove("o");
        cell.classList.remove("x");
        cell.removeEventListener("click", handleClick)
        cell.addEventListener("click", handleClick, {once: true});

    }

    isCircleTurn = false

    jogo.classList.add("x")
    jogo.classList.remove("o");
    winningMessage.classList.remove("show-winning-message")
}

const endGame = (isDraw) =>{
    if(isDraw){
        winningMessageText.innerText = "Empate!"
    }else{
        winningMessageText.innerText = isCircleTurn? "O Venceu!" : "X Venceu!"
    }

    winningMessage.classList.add("show-winning-message");
}

const checkForWin = (currentPlayer) =>{
    return winningCombinations.some((combination) => {
        return combination.every((index) => {
            return cellElements[index].classList.contains(currentPlayer)
        })
    })
}

const checkForDraw = () =>{
    return [... cellElements].every(cell =>{
        return cell.classList.contains("x") || cell.classList.contains("o")
    })
}

const placeMark = (cell, classToAdd) =>{
    cell.classList.add(classToAdd)
}

const swapTurns = () =>{
    isCircleTurn = !isCircleTurn

    jogo.classList.remove("x")
    jogo.classList.remove("o")

    if(isCircleTurn){
        jogo.classList.add("o")
    }else{
        jogo.classList.add("x")
    }
}

const handleClick = (e) =>{
    // colocar X ou O na celula
    const cell = e.target;
    const classToAdd = isCircleTurn ? "o" : "x";

    placeMark(cell, classToAdd)

    // verificar se tem vitoria
    const isWin = checkForWin(classToAdd)
    const isDraw = checkForDraw(classToAdd)
    if(isWin){
        endGame(false)
    }else if(isDraw){
        endGame(true)
    }
    // verificar se tem empate


    // mudar simbolo
    swapTurns()
};

startGame();

restartButton.addEventListener("click", startGame);



