import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Handicap } from '../api/handicap';

@Injectable({
  providedIn: 'root'
})
export class HandicapService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }
 
   getAllVulnerabilites():Observable<{ data: Handicap[] }> {
       return this.http.get<{ data: Handicap[] }>(`${this.apiUrl}/handicap`)
     }
 
     createVulnerabilite(element:Handicap):Observable<Handicap>{
         console.log(element)
         return this.http.post<Handicap>(`${this.apiUrl}/handicap`,element);
     
       }
     
       editVulnerabilite(element:Handicap):Observable<Handicap>{
         console.log(element)
         return this.http.put<Handicap>(`${this.apiUrl}/handicap`,element);
     
       }

       deleteVulnerabilite(vulnerabiliteId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/handicap/${vulnerabiliteId}`);
      }

         getVulnerabiliteById(vulnerabiliteId: number): Observable<{ data: Handicap }> {
           return this.http.get<{ data: Handicap }>(`${this.apiUrl}/handicap/${vulnerabiliteId}`);
         }
}
