import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { Besoins } from '../api/besoint';
import { Difficulte } from '../api/difficulte';

@Injectable({
  providedIn: 'root'
})
export class DifficulteService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllDifficulte():Observable<{ data: Difficulte[] }> {
    return this.http.get<{ data: Difficulte[] }>(`${this.apiUrl}/difficulteaccessoin`)
  }

  createDifficulte(element:Difficulte):Observable<Besoins>{
    console.log(element)
    return this.http.post<Difficulte>(`${this.apiUrl}/difficulteaccessoin`,element);

  }

  editDifficulte(element:Difficulte):Observable<Difficulte>{
    console.log(element)
    return this.http.put<Difficulte>(`${this.apiUrl}/difficulteaccessoin`,element);

  }

 
  deleteDifficulte(difficulteId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/difficulteaccessoin/${difficulteId}`);
  }


  
  
}
