import { Province } from "./province";

export interface Commune{
    id?: number,
    code?: string,
    libelle?: string,
    provinceId?:number
}