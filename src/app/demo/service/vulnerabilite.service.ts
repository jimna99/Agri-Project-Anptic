import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Vulnerabilite } from '../api/vulnerabilite';

@Injectable({
  providedIn: 'root'
})
export class VulnerabiliteService {
private apiUrl = environment.apiUrl;  
 
   constructor(private http: HttpClient) { }
 
   getAllVulnerabilites():Observable<{ data: Vulnerabilite[] }> {
       return this.http.get<{ data: Vulnerabilite[] }>(`${this.apiUrl}/vulnerabilite`)
     }
 
     createVulnerabilite(element:Vulnerabilite):Observable<Vulnerabilite>{
         console.log(element)
         return this.http.post<Vulnerabilite>(`${this.apiUrl}/vulnerabilite`,element);
     
       }
     
       editVulnerabilite(element:Vulnerabilite):Observable<Vulnerabilite>{
         console.log(element)
         return this.http.put<Vulnerabilite>(`${this.apiUrl}/vulnerabilite`,element);
     
       }

       deleteVulnerabilite(vulnerabiliteId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/vulnerabilite/${vulnerabiliteId}`);
      }

         getVulnerabiliteById(vulnerabiliteId: number): Observable<{ data: Vulnerabilite }> {
           return this.http.get<{ data: Vulnerabilite }>(`${this.apiUrl}/vulnerabilite/${vulnerabiliteId}`);
         }
}
