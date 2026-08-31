import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ValidatorService {
  //I do the validation service with regular expressions
  isValidNumberBinary(value: string): boolean {
    return /^[01]+$/.test(value);
  }
  isValidNumberDecimal(value: string): boolean {
    return /^[0-9]+$/.test(value);
  }
  isValidNumberHexadecimal(value: string): boolean {
    return /^[0-9A-Fa-f]+$/.test(value);
  }
}
