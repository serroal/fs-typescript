import { isNotNumber } from "./utils.ts";

interface IResult {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

interface ExerciseValues {
  target: number;
  dailyHours: number[];
}

const parseArguments = (args: string[]): ExerciseValues => {
  if (args.length < 4) throw new Error("Not enough arguments");

  const values = args.slice(2).map(Number);
  const [target, ...dailyHours] = values;

  if (isNotNumber(target) || values.some((value) => isNotNumber(value))) {
    throw new Error("Provided values were not numbers!");
  }

  return { target, dailyHours };
};

export const calculateExercises = (
  dailyHours: number[],
  target: number,
): IResult => {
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

if (process.argv[1] === import.meta.filename) {
  try {
    const { target, dailyHours } = parseArguments(process.argv);
    console.log(calculateExercises(dailyHours, target));
  } catch (error: unknown) {
    let errorMessage = "Something bad happened.";
    if (error instanceof Error) {
      errorMessage += " Error: " + error.message;
    }
    console.log(errorMessage);
  }
}
