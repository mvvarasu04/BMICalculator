function Explanation() {
  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-2">BMI Categories</h2>
      <ul className="list-disc list-inside text-gray-700">
        <li>Underweight: BMI less than 18.5</li>
        <li>Normal weight: BMI between 18.5 and 24.9</li>
        <li>Overweight: BMI between 25 and 29.9</li>
        <li>Obese: BMI 30 or greater</li>
      </ul>
      <p className="mt-4 text-sm text-gray-600">
        BMI is a useful screening tool, but it doesn't directly measure body fat or health. Always consult a healthcare provider for a full assessment.
      </p>
    </div>
  );
}

export default Explanation;