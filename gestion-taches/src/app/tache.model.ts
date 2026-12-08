export interface Tache{
    id: number;
    titre: string;
    priorite: 'base' | 'haute';
    terminee: boolean;
    creeLe: string;
}