import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environnement/environment';
import { Niveauscolaire } from '../api/niveau-scolaire';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NiveauscolaireService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllNiveaux():Observable<{ data: Niveauscolaire[] }> {
    return this.http.get<{ data: Niveauscolaire[] }>(`${this.apiUrl}/niveauscolaire`)
  }


  createNiveau(element:Niveauscolaire):Observable<Niveauscolaire>{
    console.log(element)
    return this.http.post<Niveauscolaire>(`${this.apiUrl}/niveauscolaire`,element);

  }

  editNiveau(element:Niveauscolaire):Observable<Niveauscolaire>{
    console.log(element)
    return this.http.put<Niveauscolaire>(`${this.apiUrl}/niveauscolaire`,element);

  }

 
  deleteNiveau(niveauId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/niveauscolaire/${niveauId}`);
  }


  getNiveauById(niveauId?: number): Observable<{ data: Niveauscolaire }> {
    return this.http.get<{ data: Niveauscolaire }>(`${this.apiUrl}/niveauscolaire/${niveauId}`);
  }
}
