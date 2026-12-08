import { Injectable, Inject, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Tache } from './tache.model';

@Injectable({ providedIn: 'root' })
export class TacheService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private donnees = signal<Tache[] | null>(null);
  readonly taches = this.donnees.asReadonly();

  constructor() {
    // Only touch localStorage when running in the browser
    if (isPlatformBrowser(this.platformId)) {
      const sauvegarde = localStorage.getItem('taches');
      if (sauvegarde) {
        this.donnees.set(JSON.parse(sauvegarde));
      } else {
        this.chargerDepuisHttp();
      }

      // Auto-save on every change (browser only)
      effect(() => {
        const liste = this.donnees();
        if (liste !== null) {
          localStorage.setItem('taches', JSON.stringify(liste));
        }
      });
    } else {
      // On the server: just load the initial data (no persistence)
      this.chargerDepuisHttp();
    }
  }

  private chargerDepuisHttp() {
    this.http.get<Tache[]>('taches.json').subscribe({
      next: liste => this.donnees.set(liste),
      error: () => this.donnees.set([]),
    });
  }

  ajouter(titre: string, priorite: Tache['priorite']) {
    const nouvelle: Tache = {
      id: Date.now(),
      titre,
      priorite,
      terminee: false,
      creeLe: new Date().toISOString(),
    };
    this.donnees.update(l => [...(l ?? []), nouvelle]);
  }

  basculer(id: number) {
    this.donnees.update(l =>
      (l ?? []).map(t => (t.id === id ? { ...t, terminee: !t.terminee } : t)),
    );
  }

  supprimer(id: number) {
    this.donnees.update(l => (l ?? []).filter(t => t.id !== id));
  }
}