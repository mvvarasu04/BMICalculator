import { useState } from 'react';
import { calculateBMI, getBMICategory } from '../utils/bmiUtils';

function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBMI] = useState(null);
  const [category, setCategory] = useState('');

  const handleCalculate = () => {
    const bmiValue = calculateBMI(weight, height);
    const bmiCategory = getBMICategory(bmiValue);
    setBMI(bmiValue);
    setCategory(bmiCategory);
  };

  return (
    <div className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 height-40 ">
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="border p-2 rounded  margin-3  padding-5"
        />
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="border p-2 rounded w-100  margin-3  padding-5"
        />
      </div>
      <button
        onClick={handleCalculate}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Calculate BMI
      </button>

      {bmi && (
        <div className="mt-4 text-center">
          <p className="text-xl font-semibold">Your BMI: {bmi}</p>
          <p className="text-lg text-gray-700">Category: {category}</p>
        </div>
      )}
    </div>
  );
}

export default BMICalculator;