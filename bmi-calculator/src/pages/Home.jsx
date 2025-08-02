import BMICalculator from '../componenets/BMICalculator';
import Explanation from '../componenets/Explanation';


function Home() {
  return (
    <div className="
    max-w-2xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">BMI Calculator</h1>
      <BMICalculator />
      <Explanation />
    </div>
  );
}

export default Home;