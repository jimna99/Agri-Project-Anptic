import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Vulnerabilite } from '../api/vulnerabilite';

@Injectable({
  providedIn: 'root'
})
export class VulnearbilteindividuelleService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }
 
   getAllVulnerabilites():Observable<{ data: Vulnerabilite[] }> {
       return this.http.get<{ data: Vulnerabilite[] }>(`${this.apiUrl}/vulnerabiliteindividuelle`)
     }
 
     createVulnerabilite(element:Vulnerabilite):Observable<Vulnerabilite>{
         console.log(element)
         return this.http.post<Vulnerabilite>(`${this.apiUrl}/vulnerabiliteindividuelle`,element);
     
       }
     
       editVulnerabilite(element:Vulnerabilite):Observable<Vulnerabilite>{
         console.log(element)
         return this.http.put<Vulnerabilite>(`${this.apiUrl}/vulnerabiliteindividuelle`,element);
     
       }

       deleteVulnerabilite(vulnerabiliteId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/vulnerabiliteindividuelle/${vulnerabiliteId}`);
      }

         getVulnerabiliteById(vulnerabiliteId: number): Observable<{ data: Vulnerabilite }> {
           return this.http.get<{ data: Vulnerabilite }>(`${this.apiUrl}/vulnerabiliteindividuelle/${vulnerabiliteId}`);
         }
}
