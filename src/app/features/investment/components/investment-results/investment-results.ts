import { Component, input } from '@angular/core';
import { AnnualResult } from '../../../../models/investment-result';
import { TableModule } from 'primeng/table';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investment-results',
  imports: [TableModule, CurrencyPipe],
  templateUrl: './investment-results.html',
  styleUrl: './investment-results.css',
})
export class InvestmentResults {
  readonly resultsData = input.required<AnnualResult[]>();
}
