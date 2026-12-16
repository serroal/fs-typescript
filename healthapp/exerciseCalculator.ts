interface IResult {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const calculateExercises = (dailyHours: number[], target: number): IResult => {
  const trainingDays = dailyHours.filter((hours) => hours !== 0);
  const average =
    dailyHours.length === 0
      ? 0
      : dailyHours.reduce((sum, hours) => sum + hours, 0) / dailyHours.length;

  let rating = 3;
  let ratingDescription = "Perfect! Keep going.";
  if (average < target) {
    rating = 1;
    ratingDescription = "You could do it a lot better.";
  }
  if (average === target) {
    rating = 2;
    ratingDescription = "Not too bad but could be better";
  }

  return {
    periodLength: dailyHours.length,
    trainingDays: trainingDays.length,
    success: average >= target,
    rating,
    ratingDescription,
    target,
    average,
  };
};

console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));
