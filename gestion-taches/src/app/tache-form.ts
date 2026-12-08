import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TacheService } from './tache.service';
import { Tache } from './tache.model';

@Component({
  selector: 'app-tache-form',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="envoyer()">
      <input formControlName="titre" placeholder="Nouvelle tâche">
      <select formControlName="priorite">
        <option value="basse">Basse</option>
        <option value="haute">Haute</option>
      </select>
      <button [disabled]="form.invalid">Ajouter</button>
      @if (form.controls.titre.touched && form.controls.titre.invalid) {
        <p>Au moins 3 caractères.</p>
      }
    </form>
  `,
})
export class TacheForm {
  private service = inject(TacheService);
  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group({
    titre: ['', [Validators.required, Validators.minLength(3)]],
    priorite: this.fb.control<Tache['priorite']>('basse'),
  });

  envoyer() {
    if (this.form.invalid) return;
    const { titre, priorite } = this.form.getRawValue();
    this.service.ajouter(titre, priorite);
    this.form.reset();
  }
}