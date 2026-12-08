import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TacheService } from './tache.service';

@Component({
  selector: 'app-tache-detail',
  imports: [DatePipe, RouterLink],
  template: `
    @if (tache(); as t) {
      <h2>{{ t.titre }}</h2>
      <p>Créée le {{ t.creeLe | date: 'dd/MM/yyyy' }}</p>
      <p>État : {{ t.terminee ? 'terminée' : 'en cours' }}</p>
    } @else {
      <p>Tâche introuvable.</p>
    }
    <a routerLink="/">Retour</a>
  `,
})
export class TacheDetail {
  private service = inject(TacheService);
  id = input.required<string>(); // vient de l’URL
  tache = computed(() =>
    this.service.taches()?.find(t => t.id === Number(this.id())));
}