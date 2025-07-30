export default function AlgorithmSelector({ algorithm, setAlgorithm }) {
  const algorithms = ['Bubble Sort', 'Quick Sort', 'Merge Sort'];

  return (
    <aside className="bg-gray-800 w-64 p-4">
      <h2 className="text-xl font-semibold mb-4">Choose Algorithm</h2>
      <ul className="space-y-2">
        {algorithms.map((algo) => (
          <li key={algo}>
            <button
              onClick={() => setAlgorithm(algo)}
              className={`w-full text-left px-4 py-2 rounded ${
                algorithm === algo ? 'bg-blue-600' : 'bg-gray-700'
              } hover:bg-blue-500`}
            >
              {algo}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
