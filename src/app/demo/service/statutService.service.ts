import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';

import { StatutTerre } from '../api/statutTerre';

@Injectable({
  providedIn: 'root'
})
export class StatutTerreService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllStatutTerre():Observable<{ data: StatutTerre[] }> {
    return this.http.get<{ data: StatutTerre[] }>(`${this.apiUrl}/statutterre`)
  }

  createStatutTerre(element:StatutTerre):Observable<StatutTerre>{
    console.log(element)
    return this.http.post<StatutTerre>(`${this.apiUrl}/statutterre`,element);

  }

  editStatutTerre(element:StatutTerre):Observable<StatutTerre>{
    console.log(element)
    return this.http.put<StatutTerre>(`${this.apiUrl}/statutterre`,element);

  }

 
  deleteStatutTerre(statutTerreId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/statutterre/${statutTerreId}`);
  }


  getStatutTerreById(statutTerreId: number): Observable<{ data: StatutTerre }> {
    return this.http.get<{ data: StatutTerre }>(`${this.apiUrl}/statutterre/${statutTerreId}`);
  }

  
  
}
