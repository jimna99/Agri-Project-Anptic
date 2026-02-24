import { Injectable } from '@angular/core';
import { Raisonnonscolarisation } from '../api/raison-non-scolarisation';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';

@Injectable({
  providedIn: 'root'
})
export class RaisonnonscolarisationService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllscolarisation():Observable<{ data: Raisonnonscolarisation[] }> {
    return this.http.get<{ data: Raisonnonscolarisation[] }>(`${this.apiUrl}/raisonnonscolarisation`)
  }


  createscolarisationu(element:Raisonnonscolarisation):Observable<Raisonnonscolarisation>{
    console.log(element)
    return this.http.post<Raisonnonscolarisation>(`${this.apiUrl}/raisonnonscolarisation`,element);

  }

  editscolarisation(element:Raisonnonscolarisation):Observable<Raisonnonscolarisation>{
    console.log(element)
    return this.http.put<Raisonnonscolarisation>(`${this.apiUrl}/raisonnonscolarisation`,element);

  }

 
  deletescolarisation(raisonId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/raisonnonscolarisation/${raisonId}`);
  }


  getscolarisationById(raisonId: number): Observable<{ data: Raisonnonscolarisation }> {
    return this.http.get<{ data: Raisonnonscolarisation }>(`${this.apiUrl}/raisonnonscolarisation/${raisonId}`);
  }
}
