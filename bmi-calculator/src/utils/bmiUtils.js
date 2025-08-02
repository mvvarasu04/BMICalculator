export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return bmi.toFixed(1);
}

export function getBMICategory(bmi) {
  const value = parseFloat(bmi);
  if (value < 18.5) return "Underweight";
  if (value < 24.9) return "Normal weight";
  if (value < 29.9) return "Overweight";
  if (value === 'NaN') return "Please enter valid numbers";
  return "Obese";
}