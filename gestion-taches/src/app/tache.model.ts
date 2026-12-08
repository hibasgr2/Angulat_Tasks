export interface Tache{
    id: number;
    titre: string;
    priorite: 'basse' | 'haute';
    terminee: boolean;
    creeLe: string;
}