import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hexadecimal-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './hexadecimal-component.html',
  styleUrl: './hexadecimal-component.scss',
})
export class HexadecimalComponent {
  hexadecimalNumber: string = '';
  conversionType: 'binary' | 'decimal' = 'binary';

  result: string = '';
  errorMessage: string = '';

  convert(): void {
    this.errorMessage = '';
    this.result = '';

    if (!this.hexadecimalNumber) {
      return;
    }
    const hexRegex = /^[0-9A-Fa-f]+$/;

    if (!hexRegex.test(this.hexadecimalNumber)) {
      this.errorMessage = 'Solo se permiten caracteres hexadecimales (0-9, A-F)';
      return;
    }
    const decimalValue = parseInt(this.hexadecimalNumber, 16);

    switch (this.conversionType) {
      case 'binary':
        this.result = decimalValue.toString(2);
        break;

      case 'decimal':
        this.result = decimalValue.toString();
        break;
    }
  }
}
