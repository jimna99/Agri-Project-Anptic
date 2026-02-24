import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { LienMenage } from '../api/lien-menage';

@Injectable({
  providedIn: 'root'
})
export class LienMenageService {
  getAllLiens() {
    throw new Error('Method not implemented.');
  }
private apiUrl = environment.apiUrl;  
 
   constructor(private http: HttpClient) { }
 
   getAllLienMenages():Observable<{ data: LienMenage[] }> {
       return this.http.get<{ data: LienMenage[] }>(`${this.apiUrl}/typelienmenage`)
     }
 
     createLienMenage(element:LienMenage):Observable<LienMenage>{
         console.log(element)
         return this.http.post<LienMenage>(`${this.apiUrl}/typelienmenage`,element);
     
       }
     
       editLienMenage(element:LienMenage):Observable<LienMenage>{
         console.log(element)
         return this.http.put<LienMenage>(`${this.apiUrl}/typelienmenage`,element);
     
       }

       deleteLienMenage(lienId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/typelienmenage/${lienId}`);
      }

         getLienMenageById(lienId?: number): Observable<{ data: LienMenage }> {
           return this.http.get<{ data: LienMenage }>(`${this.apiUrl}/typelienmenage/${lienId}`);
         }
}
