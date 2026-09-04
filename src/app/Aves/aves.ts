import { Dormir } from "./dormir";

export interface Aves {
    pico: string;
    plumas: string;
    nombre: string;
    habitat: string;
    peso: number;
    region: string;
    reproduccion: string;

    cazar():string;
    comer():string;
    dormir(): Dormir;

}
