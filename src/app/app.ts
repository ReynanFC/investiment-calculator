import { Component, inject } from '@angular/core';
import { Header } from './features/header/header';
import { InvestmentInput } from './features/investment/components/investment-input/investment-input';
import { InvestmentResults } from "./features/investment/components/investment-results/investment-results";
import { type ModelInput } from './models/investment-input';
import { Investment } from './features/investment/service/investment';
import { type AnnualResult } from './models/investment-result';

@Component({
  selector: 'app-root',
  imports: [Header, InvestmentInput, InvestmentResults],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private investmentService = inject(Investment);

  protected results?: AnnualResult[];

  protected onCalculate(data: ModelInput) {
    this.results = this.investmentService.calculateResults(data);
  }
}
