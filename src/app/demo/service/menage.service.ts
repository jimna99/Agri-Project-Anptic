import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Menage } from '../api/menage';

@Injectable({
  providedIn: 'root'
})
export class MenageService {

  private apiUrl = environment.apiUrl;  
     
       constructor(private http: HttpClient) { }
     
       getAllMenages():Observable<{ data: Menage[] }> {
           return this.http.get<{ data: Menage[] }>(`${this.apiUrl}/menage`)
         }
     
         createMenage(element:Menage):Observable<Menage>{
             console.log(element)
             return this.http.post<Menage>(`${this.apiUrl}/menage`,element);
         
           }
         
           editMenage(element:Menage):Observable<Menage>{
             console.log(element)
             return this.http.put<Menage>(`${this.apiUrl}/menage`,element);
         
           }
    
           deleteMenage(menageId: number): Observable<void> {
            return this.http.delete<void>(`${this.apiUrl}/menage/${menageId}`);
          }
          getMenageById(menageId: number): Observable<Menage> {
            return this.http.get<{ data: Menage }>(`${this.apiUrl}/menage/${menageId}`).pipe(
              map(response => response.data) // ✅ Retourne directement Menage
            );
          }
          
}
