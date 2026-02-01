import React, { useState } from 'react';

const MultiProgressBar = () => {

  const [inputs, setInputs] = useState([30, 60, 45]);

  const updateValue = (index, newValue) => {
    const newInputs = [...inputs];
    newInputs[index] = Number(newValue);
    setInputs(newInputs);
  };

  //  Average calculate  (Main Bar)
  const total = inputs.reduce((acc, val) => acc + val, 0);
  const average = Math.round(total / inputs.length);

  //  Color determine  function (Logic from Doc)
  const getBarColor = (val) => (val < 40 ? 'bg-red-500' : 'bg-green-500');

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md border border-gray-100 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Multi Progress Tracker</h2>

      {/* MAIN PROGRESS BAR*/}
      <div className="mb-8">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-bold text-gray-700">Overall Progress</span>
          <span className="text-sm font-bold text-blue-600">{average}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div 
            className="bg-blue-600 h-4 rounded-full transition-all duration-500" 
            style={{ width: `${average}%` }}
          ></div>
        </div>
      </div>

      <hr className="mb-6" />

      {/* INDIVIDUAL INPUTS & BARS */}
      <div className="space-y-6">
        {inputs.map((val, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Sub-Task {index + 1}
              </label>
              <span className={`text-xs font-bold px-2 py-1 rounded ${val < 40 ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'}`}>
                {val}%
              </span>
            </div>

           
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={val}
              onChange={(e) => updateValue(index, e.target.value)}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />

          
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${getBarColor(val)}`}
                style={{ width: `${val}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

     
      <button 
        onClick={() => setInputs([...inputs, 0])}
        className="mt-6 w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 hover:border-blue-400 hover:text-blue-400 transition text-sm font-medium"
      >
        + Add New Sub-Task
      </button>
    </div>
  );
};

export default MultiProgressBar;