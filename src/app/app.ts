import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './features/header/header';
import { InvestmentInput } from './features/investment-input/investment-input';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, InvestmentInput],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
