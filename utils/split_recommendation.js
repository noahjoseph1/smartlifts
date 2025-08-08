import { workoutSplits } from '../data/workoutSplits';

export const getSplitRecommendation = (goals, days) => {
  if (days === 'flexible') {
    return workoutSplits[`${goals}-flexible`];
  }
  const key = `${goals}-${days}`;
  return workoutSplits[key] || workoutSplits['muscle-3'];
};