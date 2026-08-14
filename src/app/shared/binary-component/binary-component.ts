import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-binary-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './binary-component.html',
  styleUrl: './binary-component.scss',
})
export class BinaryComponent {
  binaryNumber: string = '';
  conversionType: 'decimal' | 'hexadecimal' = 'decimal';

  result: string = '';
  errorMessage: string = '';

  convert(): void {

    this.errorMessage = '';
    this.result = '';

    if (!this.binaryNumber) {
      return;
    }

    const binaryRegex = /^[01]+$/;

    if (!binaryRegex.test(this.binaryNumber)) {
      this.errorMessage =
        'Solo se permiten valores binarios (0 y 1)';
      return;
    }

    const decimalValue = parseInt(this.binaryNumber, 2);

    switch (this.conversionType) {

      case 'decimal':
        this.result = decimalValue.toString();
        break;

      case 'hexadecimal':
        this.result = decimalValue.toString(16).toUpperCase();
        break;
    }
  }
}
