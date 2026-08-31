import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConverterService } from '../../services/converter-service'
import { ValidatorService } from '../../services/validator-service'
import { ResultErrorComponenet } from '../result-error-component/result-error-componenet/result-error-componenet'
import { NumberSystem } from '../../types/number-system.type'

@Component({
  selector: 'app-binary-component',
  imports: [FormsModule, CommonModule, ResultErrorComponenet],
  templateUrl: './binary-component.html',
  styleUrl: './binary-component.scss',
})
export class BinaryComponent {
  binaryNumber: string = '';
  conversionType: Exclude<NumberSystem, 'binary'> = 'decimal';

  result: string = '';
  errorMessage: string = '';

  private converterService = inject(ConverterService);
  private validatorService = inject(ValidatorService);

  convert(): void {

    this.errorMessage = '';
    this.result = '';

    if (!this.binaryNumber) {
      return;
    }

    if (!this.validatorService.isValidNumberBinary(this.binaryNumber)) {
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
