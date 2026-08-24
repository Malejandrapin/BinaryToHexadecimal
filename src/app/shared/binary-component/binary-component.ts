import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConverterService } from '../../services/converter-service'
import { ResultErrorComponenet } from '../result-error-component/result-error-componenet/result-error-componenet'

@Component({
  selector: 'app-binary-component',
  imports: [FormsModule, CommonModule, ResultErrorComponenet],
  templateUrl: './binary-component.html',
  styleUrl: './binary-component.scss',
})
export class BinaryComponent {
  binaryNumber: string = '';
  conversionType: 'decimal' | 'hexadecimal' = 'decimal';

  result: string = '';
  errorMessage: string = '';

  private converterService = inject(ConverterService);

  convert(): void {

    this.errorMessage = '';
    this.result = '';

    if (!this.binaryNumber) {
      return;
    }

    if (!this.converterService.isValidNumberBinary(this.binaryNumber)) {
      this.errorMessage =
        'Only binary values (0 and 1) are allowed';
      return;
    }

    switch (this.conversionType) {

      case 'decimal':
        this.result = this.converterService.binaryToDecimal(this.binaryNumber);
        break;

      case 'hexadecimal':
        this.result = this.converterService.binaryToHexadecimal(this.binaryNumber);
        break;
    }
  }
}
