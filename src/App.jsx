import Tooltip from "./Tooltip";

export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 gap-8
  bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200
  animate-gradient-x">

      <h1 className="text-3xl font-bold text-gray-800">React Tooltip Demo 🚀</h1>

      <Tooltip text="This is a tooltip on top" position="top">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          Hover Me (Top)
        </button>
      </Tooltip><br></br>

      <Tooltip text="Tooltip at the bottom!" position="bottom">
        <span className="text-lg text-gray-700 underline cursor-pointer">
          Hover me (Bottom)
        </span>
      </Tooltip><br></br>

      <Tooltip text="Tooltip from the left" position="left">
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Left Tooltip
        </button>
      </Tooltip><br></br>

      <Tooltip text="Tooltip on the right!" position="right">
        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
          Right Tooltip
        </button>
      </Tooltip><br></br>
    </div>
  );
}
