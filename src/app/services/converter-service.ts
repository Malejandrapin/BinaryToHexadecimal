import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConverterService {



  //Conversion from binary to decimal and hexadecimal
  binaryToDecimal(value: string): string {
    return parseInt(value, 2).toString();
  }
  binaryToHexadecimal(value: string): string {
    return parseInt(value, 2).toString(16).toUpperCase();
  }
  //Conversion from decimal to binary and hexadecimal
  decimalToBinary(value: string): string {
    return parseInt(value, 10).toString(2);
  }
  decimalToHexadecimal(value: string): string {
    return parseInt(value, 10).toString(16).toUpperCase();
  }
  //Conversion from hexadecimal to binary and decimal
  hexadecimalToBinary(value: string): string {
    return parseInt(value, 16).toString(2);
  }
  hexadecimalToDecimal(value: string): string {
    return parseInt(value, 16).toString();
  }
}
