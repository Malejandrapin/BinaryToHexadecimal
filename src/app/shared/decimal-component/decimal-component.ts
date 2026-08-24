import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConverterService } from '../../services/converter-service'
import { ResultErrorComponenet } from '../result-error-component/result-error-componenet/result-error-componenet'

@Component({
  selector: 'app-decimal-component',
  imports: [FormsModule, CommonModule, ResultErrorComponenet],
  templateUrl: './decimal-component.html',
  styleUrl: './decimal-component.scss',
})
export class DecimalComponent {
  decimalNumber: string = '';
  conversionType: 'binary' | 'hexadecimal' = 'binary';

  result: string = '';
  errorMessage: string = '';

  private converterService = inject(ConverterService);

  convert(): void {
    this.errorMessage = '';
    this.result = '';

    if (!this.decimalNumber) {
      return;
    }

    if (!this.converterService.isValidNumberDecimal(this.decimalNumber)) {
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
