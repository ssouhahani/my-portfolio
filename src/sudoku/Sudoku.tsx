import { useState, useEffect } from "react";
import { generatePuzzle, copyBoard } from "./sudokuLogic";
import "./Sudoku.css";
import hintIcon from "../assets/website.png";
export default function Sudoku() {

    const [game, setGame] = useState(() => generatePuzzle(40));

    const [board, setBoard] = useState(() =>
        copyBoard(game.puzzle)
    );

    const [selected, setSelected] = useState<{
        row: number;
        col: number;
    } | null>(null);

    const [message, setMessage] = useState("");

    function enterNumber(num: number) {

    if (!selected) return;

    const { row, col } = selected;

    if (game.puzzle[row][col] !== 0) return;

    const newBoard = copyBoard(board);

    newBoard[row][col] = num;

    setBoard(newBoard);
    setMessage("");
}
function newGame() {

    const newPuzzle = generatePuzzle(40);

    setGame(newPuzzle);
    setBoard(copyBoard(newPuzzle.puzzle));
    setSelected(null);
    setMessage("");
}
function clearBoard(){
    setBoard(copyBoard(game.puzzle));
    setSelected(null);
    setMessage("");
}
function giveHint() {

    if (!selected) {
        setMessage("Select a square first!");
        return;
    }

    const { row, col } = selected;

    if (game.puzzle[row][col] !== 0) {
        setMessage("Select an editable square!");
        return;
    }

    const newBoard = copyBoard(board);

    newBoard[row][col] = game.solution[row][col];

    setBoard(newBoard);
    setMessage("Hint revealed!");
}
function checkBoard() {

    let empty = false;

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {
                empty = true;
            }

            else if (
                board[row][col] !== game.solution[row][col]
            ) {
                setMessage("Some numbers are incorrect!");
                return;
            }
        }
    }

    if (empty) {
        setMessage("Looking good so far!");
    } else {
        setMessage("Congratulations! You won!");
    }
}
function revealSolution() {

    setBoard(copyBoard(game.solution));
    setMessage("Solution revealed!");
}
useEffect(() => {

    function handleKeyDown(event: KeyboardEvent) {

        if (!selected) return;

        const { row, col } = selected;

        if (/^[1-9]$/.test(event.key)) {
            enterNumber(Number(event.key));
        }

        else if (
            event.key === "Backspace" ||
            event.key === "Delete" ||
            event.key === "0"
        ) {
            event.preventDefault();
            enterNumber(0);
        }

        else if (event.key === "ArrowUp") {
            event.preventDefault();
            setSelected({
                row: Math.max(0, row - 1),
                col
            });
        }

        else if (event.key === "ArrowDown") {
            event.preventDefault();
            setSelected({
                row: Math.min(8, row + 1),
                col
            });
        }

        else if (event.key === "ArrowLeft") {
            event.preventDefault();
            setSelected({
                row,
                col: Math.max(0, col - 1)
            });
        }

        else if (event.key === "ArrowRight") {
            event.preventDefault();
            setSelected({
                row,
                col: Math.min(8, col + 1)
            });
        }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
        window.removeEventListener("keydown", handleKeyDown);
    };

});

    return (

    <div className="sudoku-container">

        <h1>Sudoku</h1>
        <p>Challenge your mind!</p>

        <div className="sudoku-board">

            {board.map((row, rowIndex) =>
                row.map((num, colIndex) => (

                    <button
                        key={`${rowIndex}-${colIndex}`}

                        className={`sudoku-cell
                            ${game.puzzle[rowIndex][colIndex] !== 0
                                ? "fixed" : ""}
                            ${selected?.row === rowIndex &&
                              selected?.col === colIndex
                                ? "selected" : ""}
                        `}

                        onClick={() =>
                            setSelected({
                                row: rowIndex,
                                col: colIndex
                            })
                        }
                    >
                        {num === 0 ? "" : num}
                    </button>

                ))
            )}

        </div>

        <div className="sudoku-numpad">

    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
        <button
            key={num}
            onClick={() => enterNumber(num)}
        >
            {num}
        </button>
        
    ))}
     <button
        className="erase-button"
        onClick={() => enterNumber(0)}
    >
        X
    </button>


</div>

<div className="sudoku-controls">

    <button onClick={newGame}>New Game</button>

    <button onClick={giveHint} className ="hint-button" >
        <img src={hintIcon} alt="" />
    </button>

    <button onClick={checkBoard}>Check</button>

    <button onClick={revealSolution}>Solve</button>
    
    <button onClick={clearBoard}>Clear All</button>

</div>

<p>{message}</p>

    </div>
);

}