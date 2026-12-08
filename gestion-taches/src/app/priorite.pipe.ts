import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'priorite' })
export class PrioritePipe implements PipeTransform {
  transform(valeur: 'basse' | 'haute'): string {
    return valeur === 'haute' ? '🔴 Urgent' : '🟢 Normal';
  }
}