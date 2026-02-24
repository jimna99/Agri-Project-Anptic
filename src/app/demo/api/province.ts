import { Commune } from "./commune";

export interface Province{
   id: number,
   code:number,
   libelle:string,
   communes: Commune[]
}