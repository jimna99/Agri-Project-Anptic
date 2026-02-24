import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Incidentsurenfant } from '../api/incidentsurenfant';

@Injectable({
  providedIn: 'root'
})
export class IncidentsurenfantService {

  private apiUrl = environment.apiUrl;  
     
       constructor(private http: HttpClient) { }
     
       getAllIncidentsurenfants():Observable<{ data: Incidentsurenfant[] }> {
           return this.http.get<{ data: Incidentsurenfant[] }>(`${this.apiUrl}/incidentsurenfant`)
         }
     
         createIncidentsurenfant(element:Incidentsurenfant):Observable<Incidentsurenfant>{
             console.log(element)
             return this.http.post<Incidentsurenfant>(`${this.apiUrl}/incidentsurenfant`,element);
         
           }
         
           editIncidentsurenfant(element:Incidentsurenfant):Observable<Incidentsurenfant>{
             console.log(element)
             return this.http.put<Incidentsurenfant>(`${this.apiUrl}/incidentsurenfant`,element);
         
           }
    
           deleteIncidentsurenfant(incidentsurenfantId: number): Observable<void> {
            return this.http.delete<void>(`${this.apiUrl}/incidentsurenfant/${incidentsurenfantId}`);
          }
    
             getIncidentsurenfantById(incidentsurenfantId: number): Observable<{ data: Incidentsurenfant }> {
               return this.http.get<{ data: Incidentsurenfant }>(`${this.apiUrl}/incidentsurenfant/${incidentsurenfantId}`);
             }
}
