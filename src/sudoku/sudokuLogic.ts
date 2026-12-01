export type Board = number[][];

export function createEmptyBoard(): Board {
    return Array.from({ length: 9 }, () => 
        Array(9).fill(0)
    );
}
export function isValid(
    board: Board,
    row: number,
    col: number,
    num: number
): boolean {

    // Check the row
    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num) {
            return false;
        }
    }

    // Check the column
    for (let i = 0; i < 9; i++) {
        if (board[i][col] === num) {
            return false;
        }
    }

    // Check the 3x3 box
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] === num) {
                return false;
            }
        }
    }

    return true;
}
export function solveSudoku(board: Board): boolean {

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {
                for (const num of shuffleNumbers()) {
                

                    if (isValid(board, row, col, num)) {

                        board[row][col] = num;

                        if (solveSudoku(board)) {
                            return true;
                        }

                        board[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}
function shuffleNumbers(): number[] {

    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

    for (let i = numbers.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [numbers[i], numbers[j]] = 
            [numbers[j], numbers[i]];
    }

    return numbers;
}
export function copyBoard(board: Board): Board {
    return board.map(row => [...row]);
}
export function countSolutions(
    board: Board,
    limit: number = 2
): number {

    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {

                let count = 0;

                for (let num = 1; num <= 9; num++) {

                    if (isValid(board, row, col, num)) {

                        board[row][col] = num;

                        count += countSolutions(
                            board, limit - count
                        );

                        board[row][col] = 0;

                        if (count >= limit) {
                            return count;
                        }
                    }
                }

                return count;
            }
        }
    }

    return 1;
}
export function generatePuzzle(
    difficulty: number = 40
): { puzzle: Board; solution: Board } {

    const solution = createEmptyBoard();

    solveSudoku(solution);

    const puzzle = copyBoard(solution);

    const positions = Array.from(
        { length: 81 }, (_, i) => i
    );

    // Shuffle the positions
    for (let i = positions.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [positions[i], positions[j]] =
            [positions[j], positions[i]];
    }

    let removed = 0;

    for (const position of positions) {

        if (removed >= difficulty) {
            break;
        }

        const row = Math.floor(position / 9);
        const col = position % 9;

        const backup = puzzle[row][col];

        puzzle[row][col] = 0;

        if (countSolutions(puzzle) === 1) {
            removed++;
        } else {
            puzzle[row][col] = backup;
        }
    }

    return { puzzle, solution };
}