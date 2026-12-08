import { Component, computed, inject, signal } from '@angular/core';
import { TacheService } from './tache.service';
import { TacheItem } from './tache-item';
import { TacheForm } from './tache-form';

@Component({
  selector: 'app-tache-liste',
  imports: [TacheItem, TacheForm],
  template: `
    <app-tache-form />
    <button (click)="masquer.set(!masquer())">
      {{ masquer() ? 'Tout afficher' : 'Masquer les terminées' }}
    </button>
    <p>Restantes : {{ restantes() }}</p>

    @if (service.taches() === null) {
      <p>Chargement…</p>
    } @else {
      @for (t of visibles(); track t.id) {
        <app-tache-item [tache]="t"
          (basculer)="service.basculer(t.id)"
          (supprimer)="service.supprimer(t.id)" />
      } @empty {
        <p>Aucune tâche.</p>
      }
    }
  `,
})
export class TacheListe {
  service = inject(TacheService);
  masquer = signal(false);
  visibles = computed(() =>
    (this.service.taches() ?? []).filter(t => !this.masquer() || !t.terminee));
  restantes = computed(() =>
    (this.service.taches() ?? []).filter(t => !t.terminee).length);
}