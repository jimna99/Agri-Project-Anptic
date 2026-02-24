import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { Besoins } from '../api/besoint';
import { EtatHabita } from '../api/etatHabita';

@Injectable({
  providedIn: 'root'
})
export class EtatHabitaService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAlletatHabita():Observable<{ data: EtatHabita[] }> {
    return this.http.get<{ data: EtatHabita[] }>(`${this.apiUrl}/etathabitation`)
  }

  createetatHabita(element:EtatHabita):Observable<EtatHabita>{
    console.log(element)
    return this.http.post<EtatHabita>(`${this.apiUrl}/etathabitation`,element);

  }

  editetatHabita(element:EtatHabita):Observable<EtatHabita>{
    console.log(element)
    return this.http.put<EtatHabita>(`${this.apiUrl}/etathabitation`,element);

  }

  getEtatById(etatId?: number): Observable<{ data: EtatHabita }> {
    return this.http.get<{ data: EtatHabita }>(`${this.apiUrl}/etathabitation/${etatId}`);
  }

 
  deleteetatHabita(difficulteId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/etathabitation/${difficulteId}`);
  }


  
  
}
