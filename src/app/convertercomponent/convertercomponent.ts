import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-convertercomponent',
  imports: [FormsModule, CommonModule],
  templateUrl: './convertercomponent.html',
  styleUrl: './convertercomponent.scss',
})
export class Convertercomponent {
  bits: string[] = ['0', '0', '0', '0','0', '0', '0', '0'];
  
  options: string[] = ['0', '1'];

  hexadecimalResult: string = '';

  converter(): void {
    const binaryString = this.bits.join('');
    
    // Primero convierrto de binario (base 2) a decimal
    const decimalValue = parseInt(binaryString, 2);
    
    // Luego se convierte de decimal a hexadecimal (base 16) 
    this.hexadecimalResult = decimalValue.toString(16).toUpperCase();
  }
}
