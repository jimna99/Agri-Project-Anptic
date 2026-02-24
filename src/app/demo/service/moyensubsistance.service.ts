import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Moyensubsistance } from '../api/moyensubsistance';

@Injectable({
  providedIn: 'root'
})
export class MoyensubsistanceService {

  private apiUrl = environment.apiUrl;  
     
       constructor(private http: HttpClient) { }
     
       getAllMoyensubsistances():Observable<{ data: Moyensubsistance[] }> {
           return this.http.get<{ data: Moyensubsistance[] }>(`${this.apiUrl}/moyensubsistance`)
         }
     
         createMoyensubsistance(element:Moyensubsistance):Observable<Moyensubsistance>{
             console.log(element)
             return this.http.post<Moyensubsistance>(`${this.apiUrl}/moyensubsistance`,element);
         
           }
         
           editMoyensubsistance(element:Moyensubsistance):Observable<Moyensubsistance>{
             console.log(element)
             return this.http.put<Moyensubsistance>(`${this.apiUrl}/moyensubsistance`,element);
         
           }
    
           deleteMoyensubsistance(moyensubsistanceId: number): Observable<void> {
            return this.http.delete<void>(`${this.apiUrl}/moyensubsistance/${moyensubsistanceId}`);
          }
    
             getMoyensubsistanceById(moyensubsistanceId: number): Observable<{ data: Moyensubsistance }> {
               return this.http.get<{ data: Moyensubsistance }>(`${this.apiUrl}/moyensubsistance/${moyensubsistanceId}`);
             }
}
