/*
 ** The Gameboard represents the state of the board
 ** Each equare holds a Cell (defined later)
 ** and we expose a dropToken method to be able to add Cells to squares
 */
function Gameboard(){
    const rows = 3;
    const col = 3;
    const board =[];

    //Board Initialization 
    for(let i = 0; i < rows; i++){
        board[i]=[];
        for(let j = 0; j < col; j++){
            board[i].push(Cell());
        }
    }


    //Get Method (Access Modifier)
    const getBoard = () => board;
    
    /*
    printBoard():
        1. board.map((row) => ...) grabs one row array from board.
        2. row.map((cell) => cell.getValue()) loops through the items in that row. JavaScript temporarily names the current item cell (which is the { addToken, getValue } object created in Step 2) and invokes its .getValue() method to pull out the hidden value.
    */
    const printBoard = () =>{
        const boardWithCellValues = board.map((row) => row.map((cell)=> cell.getValue()));
        boardWithCellValues.forEach((row) => console.log(row));
    };

    const playerSelection = (row,col,playToken) => {
        const cellValue = board[row][col];
        if(cellValue.getValue()=== ""){
            cellValue.addToken(playToken);
            return true;
        }
        else{
            return false;
        }
    };

    const clearBoard = () =>{
        board.forEach((row)=> {
            row.forEach((cell)=>{
                if(cell.getValue()){
                    cell.addToken("");
                }
            }); //End of Cell
        });// End of row
    };

    return {
        getBoard,
        printBoard,
        playerSelection,
        clearBoard,
    };
}

/*
 ** A Cell represents one "square" on the board and can have one of
 ** "": no token is in the square,
 ** 1: Player One's token,
 ** 2: Player 2's token
 */
function Cell(){
    let value = "";

    const addToken = (playerToken)=>{
        value = playerToken;
    };

    const getValue = () =>{
        return value;
    };

    return{
        addToken,
        getValue,
    };
}

/*
 ** The GameController will be responsible for controlling the
 ** flow and state of the game's turns, as well as whether
 ** anybody has won the game
 */
function GameController(){
    const player1Name = "Zach";
    const player2Name = "Haileigh";

    let roundCount = 1;

    const players = [
        {
            name: player1Name,
            token: "X",
            score: 0,
        },
        {
            name: player2Name,
            token: "O",
            score: 0,
        },
    ];

    const gameEndResult =[
        {
            round: roundCount,
            result: "NA", 
        },
    ];

    const board = Gameboard();

    let gameOver = false;
    let activePlayer = players[0];

    const getActivePlayer = () =>{
        return activePlayer;
    };

    const getGameOver = () =>{
        return gameOver;
    }
    const switchActivePlayer = () =>{
        activePlayer = activePlayer === players[0] ? players[1]: players[0];
    };

    const printNewRound = () => {
        board.printBoard();
        console.log(`It is now ${getActivePlayer().name}'s turn...`);
    };

    const checkWinner = (currentBoard, token) =>{
        const winningCombos = [
            // Rows
            [[0, 0], [0, 1], [0, 2]],
            [[1, 0], [1, 1], [1, 2]],
            [[2, 0], [2, 1], [2, 2]],
            // Columns
            [[0, 0], [1, 0], [2, 0]],
            [[0, 1], [1, 1], [2, 1]],
            [[0, 2], [1, 2], [2, 2]],
            // Diagonals
            [[0, 0], [1, 1], [2, 2]],
            [[0, 2], [1, 1], [2, 0]],
        ];

        return winningCombos.some((combination) => 
            combination.every(([row,col]) =>currentBoard[row][col].getValue()===token)
        );
    };

    const checkTie = (currentBoard) =>{
        return currentBoard
        .flat()
        .every((cell)=>cell.getValue()!= "");
    };

    const playRound = (row, col) =>{
        console.log(`${getActivePlayer().name} selected ${row} and ${col}...`);
        if (getGameOver()){
            return;
        }
        //Win,Tie, or Continue(Switch + printNewRound):
        if(board.playerSelection(row,col,getActivePlayer().token)){
            //Where win and loss logic will go...
            const currentBoard = board.getBoard();
            //1. Check Winner
            if(checkWinner(currentBoard,getActivePlayer().token)){
                console.log(`${getActivePlayer().name} Wins!`);
                board.printBoard();
                gameOver = true;
                roundCount++;
                getActivePlayer().score++; //Increment Player's Score... 
                gameEndResult.result = `${getActivePlayer().name} Wins!`;
                return;
            }
            //2. Check Tie
            else if(checkTie(currentBoard)){
                console.log(`GAME HAS ENDED IN TIE...`);
                gameOver = true;
                roundCount++;
                gameEndResult.result = `GAME HAS ENDED IN TIE...`;
                return;
            }
            //3. Check Game Over

            //4. Continue Playing... No Win or Tie
            else{
            switchActivePlayer();
            printNewRound(); 
            }

        }
        else{
            //Retry if Selection is already Picked...
            console.log(`Retry. Already picked... ${getActivePlayer().name}, PICK AGAIN`);
        }
    };

    const restoreDefaults = () => {
        gameOver = false;
        gameEndResult.result = "NA";
        board.clearBoard();
        activePlayer = players[0];
    };

    const getWinningResult = () => {
        return gameEndResult.result;
    }

      // Initial play game message
      printNewRound();

    return{
        getActivePlayer,
        getGameOver,
        switchActivePlayer,
        printNewRound,
        playRound,
        checkWinner,
        checkTie,
        getBoard: board.getBoard,
        restoreDefaults,
        getWinningResult,
    };
}
function ScreenController (){
    const game = GameController();
    const playerTurnDiv = document.querySelector(".turn");
    const boardDiv = document.querySelector(".board");
    const playAgainBtn = document.querySelector(".playAgain-btn");

    const updateScreen = () =>{
        const board = game.getBoard();
        const activePlayer = game.getActivePlayer();
        const winningResult = game.getWinningResult();

        boardDiv.textContent = "";
        playAgainBtn.style.visibility = game.getGameOver() ? "visible" : "hidden";
        if(game.getGameOver()){
            playerTurnDiv.textContent = `${winningResult}`;
        }
        else{
            playerTurnDiv.textContent = `${activePlayer.name}'s Turn... `;
        }


        board.forEach((row, rowIndex) =>{
            row.forEach((cell, colIndex) => {
                const cellButton = document.createElement("button");
                cellButton.classList.add("cell");

                cellButton.dataset.row = rowIndex;
                cellButton.dataset.col = colIndex;

                cellButton.textContent = cell.getValue();
                boardDiv.appendChild(cellButton);
            });
        });
    };
    //Update Screen For Click on Board
    function clickHandlerBoard(e){
        const rowValue = e.target.dataset.row;
        const colValue = e.target.dataset.col;

        if (!rowValue || !colValue) return;

        game.playRound(rowValue,colValue); // game.playRound(Number(rowValue), Number(colValue));
        updateScreen();
    }

    function clickPlayAgain(e){
        //This is where to clear to defaults?
        game.restoreDefaults();
        updateScreen();
    }
    boardDiv.addEventListener("click", clickHandlerBoard);
    playAgainBtn.addEventListener("click", clickPlayAgain);

    // Initial render
    updateScreen();
}

ScreenController();
/* 
    const controller = GameController();
    //Test Cases: Z -> H -> Z -> H(duplicate) -> H (Retry)
    controller.playRound(1,1);
    controller.playRound(1,0);
    controller.playRound(1,2);
    controller.playRound(1,2);
    controller.playRound(0,0);
    controller.playRound(0,1);
    controller.playRound(2,0);
*/
//Test Cases: 
    //controller.playRound(1,1);
    //controller.playRound(1,1);
    //controller.playRound(1,2);