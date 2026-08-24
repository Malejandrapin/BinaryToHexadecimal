import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-result-error-componenet',
  imports: [CommonModule],
  templateUrl: './result-error-componenet.html',
  styleUrl: './result-error-componenet.scss',
})
export class ResultErrorComponenet {
  @Input() result: string = '';
  @Input() errorMessage: string = '';
}
