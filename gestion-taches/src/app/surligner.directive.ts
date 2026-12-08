import { Directive, signal } from '@angular/core';

@Directive({
  selector: '[appSurligner]',
  host: {
    '(mouseenter)': 'actif.set(true)',
    '(mouseleave)': 'actif.set(false)',
    '[style.background]': "actif() ? '#8883' : ''",
  },
})
export class SurlignerDirective {
  actif = signal(false);
}