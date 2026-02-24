import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { RaisonAgricole } from '../api/raisonAgricole';
import { Raisontension } from '../api/raisontension';

@Injectable({
  providedIn: 'root'
})
export class RaisonTensionService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllRaison():Observable<{ data: Raisontension[] }> {
    return this.http.get<{ data: Raisontension[] }>(`${this.apiUrl}/raisontension`)
  }

  createRaison(element:Raisontension):Observable<Raisontension>{
    console.log(element)
    return this.http.post<Raisontension>(`${this.apiUrl}/raisontension`,element);

  }

  editRaison(element:Raisontension):Observable<Raisontension>{
    console.log(element)
    return this.http.put<Raisontension>(`${this.apiUrl}/raisontension`,element);

  }

 
  deleteRaison(raisonId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/raisontension/${raisonId}`);
  }


  
  
}
