import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PrioritePipe } from './priorite.pipe';
import { SurlignerDirective } from './surligner.directive';
import { Tache } from './tache.model';

@Component({
  selector: 'app-tache-item',
  imports: [RouterLink, PrioritePipe, SurlignerDirective],
  template: `
    <div appSurligner>
      <input type="checkbox" [checked]="tache().terminee" (change)="basculer.emit()">
      <a [routerLink]="['/taches', tache().id]"
         [style.text-decoration]="tache().terminee ? 'line-through' : 'none'">
        {{ tache().titre }}
      </a>
      <small>{{ tache().priorite | priorite }}</small>
      <button (click)="supprimer.emit()">Supprimer</button>
    </div>
  `,
})
export class TacheItem {
  tache = input.required<Tache>();
  basculer = output<void>();
  supprimer = output<void>();
}