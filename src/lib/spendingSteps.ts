/** Offer the largest bulk quantity the full selected budget can fund. */
export const spendingBulkStep = (costPerUnit: number, totalBudget: number): number => {
  if (costPerUnit * 100 <= totalBudget) return 100;
  if (costPerUnit * 10 <= totalBudget) return 10;
  return 1;
};