import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-hydrated',
  imports: [],
  template: `
    <h3>Hydrated Component</h3>
    <p>{{ description }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: ``,
})
export class Hydrated {
  description = 'This component was hydrated from the server and did not have to be recreated.';
}
