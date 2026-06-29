import { Component, output } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { type ModelInput } from '../../models/investment-input';

@Component({
  selector: 'app-investment-input',
  imports: [ReactiveFormsModule, InputNumberModule, ButtonModule],
  templateUrl: './investment-input.html',
  styleUrl: './investment-input.css',
})
export class InvestmentInput {
  protected readonly dataForm = output<ModelInput>();

  protected form = new FormGroup({
    initialInvestment: new FormControl<number>(0, [Validators.required, Validators.min(0)]),
    annualInvestment:  new FormControl<number>(0, [Validators.required, Validators.min(0)]),
    expectedReturn:    new FormControl<number>(0, [Validators.required, Validators.min(0.01)]),
    duration:          new FormControl<number>(0, [Validators.required, Validators.min(1)]),
  });

  protected onSubmit(): void {
    if (this.form.invalid) return;

    this.dataForm.emit(this.form.getRawValue() as ModelInput);
  }
}
