import { Injectable, inject, signal, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Tache } from './tache.model';

@Injectable({ providedIn: 'root' })
export class TacheService {
  private http = inject(HttpClient);
  private donnees = signal<Tache[] | null>(null);
  readonly taches = this.donnees.asReadonly();

  constructor() {
    const sauvegarde = localStorage.getItem('taches');
    if (sauvegarde) {
      this.donnees.set(JSON.parse(sauvegarde));
    } else {
      this.http.get<Tache[]>('taches.json').subscribe({
        next: liste => this.donnees.set(liste),
        error: () => this.donnees.set([]),
      });
    }
    // Sauvegarde automatique à chaque changement
    effect(() => {
      const liste = this.donnees();
      if (liste) localStorage.setItem('taches', JSON.stringify(liste));
    });
  }

  ajouter(titre: string, priorite: Tache['priorite']) {
    const nouvelle: Tache = {
      id: Date.now(), titre, priorite,
      terminee: false, creeLe: new Date().toISOString(),
    };
    this.donnees.update(l => [...(l ?? []), nouvelle]);
  }

  basculer(id: number) {
    this.donnees.update(l =>
      (l ?? []).map(t => (t.id === id ? { ...t, terminee: !t.terminee } : t)));
  }

  supprimer(id: number) {
    this.donnees.update(l => (l ?? []).filter(t => t.id !== id));
  }
}