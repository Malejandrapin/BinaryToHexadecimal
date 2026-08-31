import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConverterService } from '../../services/converter-service'
import { ValidatorService } from '../../services/validator-service'
import { ResultErrorComponenet } from '../result-error-component/result-error-componenet/result-error-componenet'
import { NumberSystem } from '../../types/number-system.type'

@Component({
  selector: 'app-decimal-component',
  imports: [FormsModule, CommonModule, ResultErrorComponenet],
  templateUrl: './decimal-component.html',
  styleUrl: './decimal-component.scss',
})
export class DecimalComponent {
  decimalNumber: string = '';
  conversionType: Exclude<NumberSystem, 'decimal'> = 'binary';

  result: string = '';
  errorMessage: string = '';

  private converterService = inject(ConverterService);
  private validatorService = inject(ValidatorService);

  convert(): void {
    this.errorMessage = '';
    this.result = '';

    if (!this.decimalNumber) {
      return;
    }

    if (!this.validatorService.isValidNumberDecimal(this.decimalNumber)) {
      this.errorMessage = 'Only positive whole numbers are allowed';
      return;
    }

    switch (this.conversionType) {
      case 'binary':
        this.result = this.converterService.decimalToBinary(this.decimalNumber);
        break;

      case 'hexadecimal':
        this.result = this.converterService.decimalToHexadecimal(this.decimalNumber);
        break;
    }
  }

}
