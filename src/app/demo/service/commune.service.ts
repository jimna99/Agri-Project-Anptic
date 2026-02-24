import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';

@Injectable({
  providedIn: 'root'
})
export class CommuneService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllCommune():Observable<{ data: Commune[] }> {
    return this.http.get<{ data: Commune[] }>(`${this.apiUrl}/commune`)
  }

  createCommune(element:Commune):Observable<Commune>{
    console.log(element)
    return this.http.post<Commune>(`${this.apiUrl}/commune`,element);

  }

  editCommune(element:Commune):Observable<Commune>{
    console.log(element)
    return this.http.put<Commune>(`${this.apiUrl}/commune`,element);

  }

 
  deleteCommune(communeId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/commune/${communeId}`);
  }


  getCommuneById(communeId?: number): Observable<{ data: Commune }> {
    return this.http.get<{ data: Commune }>(`${this.apiUrl}/commune/${communeId}`);
  }

  
  
}
