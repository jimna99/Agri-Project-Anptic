import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { RaisonAgricole } from '../api/raisonAgricole';

@Injectable({
  providedIn: 'root'
})
export class RaisonagricoleService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllRaison():Observable<{ data: RaisonAgricole[] }> {
    return this.http.get<{ data: RaisonAgricole[] }>(`${this.apiUrl}/raisonnonpratiqueagricole`)
  }

  createRaison(element:RaisonAgricole):Observable<RaisonAgricole>{
    console.log(element)
    return this.http.post<RaisonAgricole>(`${this.apiUrl}/raisonnonpratiqueagricole`,element);

  }

  editRaison(element:RaisonAgricole):Observable<RaisonAgricole>{
    console.log(element)
    return this.http.put<RaisonAgricole>(`${this.apiUrl}/raisonnonpratiqueagricole`,element);

  }

 
  deleteRaison(raisonId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/raisonnonpratiqueagricole/${raisonId}`);
  }


  
  
}
