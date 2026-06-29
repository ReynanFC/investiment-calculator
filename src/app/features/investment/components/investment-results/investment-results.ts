import { Component, input } from '@angular/core';
import { AnnualResult } from '../../../../models/investment-result';

@Component({
  selector: 'app-investment-results',
  imports: [],
  templateUrl: './investment-results.html',
  styleUrl: './investment-results.css',
})
export class InvestmentResults {
  readonly resultsData = input.required<AnnualResult[]>();
}
