export default function ControlPanel() {
  return (
    <div className="bg-gray-800 p-4 flex justify-center items-center gap-4">
      <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500">Start</button>
      <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500">Pause</button>
      <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500">Reset</button>
    </div>
  );
}
