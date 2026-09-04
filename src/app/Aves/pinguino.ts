import { Aves } from "./aves";
import { Dormir } from "./dormir";

export class Pinguino implements Aves{
       pico: string = "";
        plumas: string= "";
        nombre: string= "";
        habitat: string= "";
        peso: number= 0;
        region: string= "";
        reproduccion: string= "";
    
        cazar():string{
            return "Pinguino cazando";
        }
        comer():string{
            return "Pinguino comiendo";
        }

        dormir(): Dormir{
            return "hielo";
        }
    
}