import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { EtatHabita } from '../api/etatHabita';
import { Etathabitation } from '../api/etathabitation';


@Injectable({
  providedIn: 'root'
})
export class EtathabitationService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }
 
   getAllVulnerabilites():Observable<{ data: Etathabitation[] }> {
       return this.http.get<{ data: Etathabitation[] }>(`${this.apiUrl}/etathabitation`)
     }
 
     createVulnerabilite(element:Etathabitation):Observable<Etathabitation>{
         console.log(element)
         return this.http.post<Etathabitation>(`${this.apiUrl}/etathabitation`,element);
     
       }
     
       editVulnerabilite(element:Etathabitation):Observable<Etathabitation>{
         console.log(element)
         return this.http.put<Etathabitation>(`${this.apiUrl}/etathabitation`,element);
     
       }

       deleteVulnerabilite(vulnerabiliteId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/etathabitation/${vulnerabiliteId}`);
      }

         getVulnerabiliteById(vulnerabiliteId: number): Observable<{ data: Etathabitation }> {
           return this.http.get<{ data: Etathabitation }>(`${this.apiUrl}/etathabitation/${vulnerabiliteId}`);
         }
}
