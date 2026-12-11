import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-screening-form',
  styleUrl: './screening-form.css',
  templateUrl: './screening-form.html',
})
export class ScreeningForm {
  readonly id = input<string | undefined>();
}