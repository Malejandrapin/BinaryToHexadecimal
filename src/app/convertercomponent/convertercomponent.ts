import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-convertercomponent',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './convertercomponent.html',
  styleUrl: './convertercomponent.scss',
})
export class Convertercomponent {
  typeConverter: 'binary' | 'decimal' | 'hexadecimal' = 'binary';
  inputValue = '';
  conversionType = '';
  result = '';
  errorMessage = '';

  convert(): void {

    this.result = '';
    this.errorMessage = '';

    if (!this.inputValue) return;

    let decimalValue = 0;

    switch (this.typeConverter) {

      case 'binary':

        if (!/^[01]+$/.test(this.inputValue)) {
          this.errorMessage = 'Solo se permiten valores binarios';
          return;
        }

        decimalValue = parseInt(this.inputValue, 2);
        break;

      case 'decimal':

        if (!/^[0-9]+$/.test(this.inputValue)) {
          this.errorMessage = 'Solo se permiten números enteros';
          return;
        }

        decimalValue = parseInt(this.inputValue, 10);
        break;

      case 'hexadecimal':

        if (!/^[0-9A-Fa-f]+$/.test(this.inputValue)) {
          this.errorMessage = 'Valor hexadecimal inválido';
          return;
        }

        decimalValue = parseInt(this.inputValue, 16);
        break;
    }

    switch (this.conversionType) {

      case 'binary':
        this.result = decimalValue.toString(2);
        break;

      case 'decimal':
        this.result = decimalValue.toString(10);
        break;

      case 'hexadecimal':
        this.result = decimalValue.toString(16).toUpperCase();
        break;
    }
  }
}
