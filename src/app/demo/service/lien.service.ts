import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Lien } from '../api/lien';

@Injectable({
  providedIn: 'root'
})
export class LienService {
private apiUrl = environment.apiUrl;  
 
   constructor(private http: HttpClient) { }
 
   getAllLiens():Observable<{ data: Lien[] }> {
       return this.http.get<{ data: Lien[] }>(`${this.apiUrl}/lienparente`)
     }
 
     createLien(element:Lien):Observable<Lien>{
         console.log(element)
         return this.http.post<Lien>(`${this.apiUrl}/lienparente`,element);
     
       }
     
       editLien(element:Lien):Observable<Lien>{
         console.log(element)
         return this.http.put<Lien>(`${this.apiUrl}/lienparente`,element);
     
       }

       deleteLien(lienId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/lienparente/${lienId}`);
      }

         getLienById(lienId?: number): Observable<{ data: Lien }> {
           return this.http.get<{ data: Lien }>(`${this.apiUrl}/lienparente/${lienId}`);
         }
}
