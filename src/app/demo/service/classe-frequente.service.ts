import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { Classe } from '../api/classe';

@Injectable({
  providedIn: 'root'
})
export class ClasseFrequenteService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllClasse():Observable<{ data: Classe[] }> {
    return this.http.get<{ data: Classe[] }>(`${this.apiUrl}/classefrequente`)
  }

  createClasse(element:Classe):Observable<Classe>{
    console.log(element)
    return this.http.post<Classe>(`${this.apiUrl}/classefrequente`,element);

  }

  editClasse(element:Classe):Observable<Classe>{
    console.log(element)
    return this.http.put<Classe>(`${this.apiUrl}/classefrequente`,element);

  }

 
  deleteClasse(Classeid: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/classefrequente/${Classeid}`);
  }


  getClasseById(classeId?: number): Observable<{ data: Classe }> {
    return this.http.get<{ data: Classe }>(`${this.apiUrl}/classefrequente/${classeId}`);
  }

  
  
}
