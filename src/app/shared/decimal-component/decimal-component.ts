import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-decimal-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './decimal-component.html',
  styleUrl: './decimal-component.scss',
})
export class DecimalComponent {
  decimalNumber: string = '';
  conversionType: 'binary' | 'hexadecimal' = 'binary';

  result: string = '';
  errorMessage: string = '';

  convert(): void {
    this.errorMessage = '';
    this.result = '';

    if (!this.decimalNumber) {
      return;
    }
    const decimalRegex = /^[0-9]+$/;

    if (!decimalRegex.test(this.decimalNumber)) {
      this.errorMessage = 'Solo se permiten números enteros positivos';
      return;
    }
    const decimalValue = parseInt(this.decimalNumber, 10);

    switch (this.conversionType) {
      case 'binary':
        this.result = decimalValue.toString(2);
        break;

      case 'hexadecimal':
        this.result = decimalValue.toString(16).toUpperCase();
        break;
    }
  }

}
