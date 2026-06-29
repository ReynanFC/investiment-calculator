import { Service } from '@angular/core';
import { ModelInput } from '../../../models/investment-input';
import { AnnualResult } from '../../../models/investment-result';

@Service()
export class Investment {
  calculateResults(data: ModelInput): AnnualResult[] {
    const annualResults: AnnualResult[] = [];

    let totalBalance = data.initialInvestment;
    let totalInvested = data.initialInvestment;
    let accumulatedInterest = 0;
    const interestRate = data.expectedReturn / 100;

    for (let i = 1; i <= data.duration; i++) {
      const interestEarned = totalBalance * interestRate;

      totalBalance += interestEarned + data.annualInvestment;
      totalInvested += data.annualInvestment;
      accumulatedInterest += interestEarned;

      annualResults.push({
        year: i,
        interest: interestEarned,
        totalInterest: accumulatedInterest,
        investedCapital: totalInvested,
        investimentValue: totalBalance
      });
    }

    return annualResults;
  }
}
