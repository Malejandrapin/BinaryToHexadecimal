import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConverterService } from '../../services/converter-service'
import { ResultErrorComponenet } from '../result-error-component/result-error-componenet/result-error-componenet'

@Component({
  selector: 'app-hexadecimal-component',
  imports: [FormsModule, CommonModule, ResultErrorComponenet],
  templateUrl: './hexadecimal-component.html',
  styleUrl: './hexadecimal-component.scss',
})
export class HexadecimalComponent {
  hexadecimalNumber: string = '';
  conversionType: 'binary' | 'decimal' = 'binary';

  result: string = '';
  errorMessage: string = '';

  private converterService = inject(ConverterService);

  convert(): void {
    this.errorMessage = '';
    this.result = '';

    if (!this.hexadecimalNumber) {
      return;
    }

    if (!this.converterService.isValidNumberHexadecimal(this.hexadecimalNumber)) {
      this.errorMessage = 'Only hexadecimal characters are allowed (0-9, A-F)';
      return;
    }

    switch (this.conversionType) {
      case 'binary':
        this.result = this.converterService.hexadecimalToBinary(this.hexadecimalNumber);
        break;

      case 'decimal':
        this.result = this.converterService.hexadecimalToDecimal(this.hexadecimalNumber);
        break;
    }
  }
}
