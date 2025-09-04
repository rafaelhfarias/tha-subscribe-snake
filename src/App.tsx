import Board from './components/Board';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Snake Game</h1>
          <p className="text-gray-400">Use arrow keys to move, SPACE to pause, R to restart</p>
        </header>
        <Board />
      </div>
    </div>
  );
}

export default App;
