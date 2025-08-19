const { useState } = React;
function Square({value, onSquareClick}) {
    return (
        <button className={`square ${value || ''}`} onClick={onSquareClick}>
            {value}
        </button>
    );
}

function App() {
    const [xIsNext, setXIsNext] = useState(true);
    const [squares, setSquares] = useState(Array(9).fill(null));
    const [showWinner, setShowWinner] = useState(false);

    function handleClick(i) {
        if (squares[i] || calculateWinner(squares)) {
            return;
        }
        const nextSquares = squares.slice();
        if (xIsNext) {
            nextSquares[i] = 'X';
        } else {
            nextSquares[i] = 'O';
        }
        setSquares(nextSquares);
        setXIsNext(!xIsNext);
    }

    function handleRestart() {
        setSquares(Array(9).fill(null));
        setXIsNext(true);
        setShowWinner(false);
    }

    const winner = calculateWinner(squares);
    let status;
    if (winner) {
        status = 'Победитель: ' + winner;
    } else {
        status = 'Следующий игрок: ' + (xIsNext ? 'X' : 'O');
    }

    useEffect(() => {
        if (winner) {
            setShowWinner(true);
            const timer = setTimeout(() => {
                setShowWinner(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [winner]);

    return (
        <div className={`game-container ${winner ? 'winner' : ''}`}>
            <div className="status">{status}</div>
            <div className="board-row">
                <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
                <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
                <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
            </div>
            <div className="board-row">
                <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
                <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
                <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
            </div>
            <div className="board-row">
                <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
                <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
                <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
            </div>
            <button className="restart-btn" onClick={handleRestart}>Новая игра</button>
        </div>
    );
}

function calculateWinner(squares) {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // горизонтали
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // вертикали
        [0, 4, 8], [2, 4, 6]             // диагонали
    ];
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}


// Показываем анимацию победы
function showWinnerAnimation() {
    const el = document.getElementById('winner-animation');
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 3000);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);