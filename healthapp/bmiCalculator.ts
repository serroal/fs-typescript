type BMIResult = "Underweight" | "Normal range" | "Overweight" | "Obese";

const calculateBmi = (height: number, weight: number): BMIResult => {
  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);

  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal range";
  if (bmi < 30) return "Overweight";
  return "Obese";
};

console.log(calculateBmi(180, 74));
