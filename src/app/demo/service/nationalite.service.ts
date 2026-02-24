import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Nationalite } from '../api/nationalite';

@Injectable({
  providedIn: 'root'
})
export class NationaliteService {

 private apiUrl = environment.apiUrl;  
 
   constructor(private http: HttpClient) { }
 
   getAllNationalites():Observable<{ data: Nationalite[] }> {
       return this.http.get<{ data: Nationalite[] }>(`${this.apiUrl}/nationalite`)
     }
 
     createNationalite(element:Nationalite):Observable<Nationalite>{
         console.log(element)
         return this.http.post<Nationalite>(`${this.apiUrl}/nationalite`,element);
     
       }
     
       editNationalite(element:Nationalite):Observable<Nationalite>{
         console.log(element)
         return this.http.put<Nationalite>(`${this.apiUrl}/nationalite`,element);
     
       }

       deleteNationalite(nationaliteId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/nationalite/${nationaliteId}`);
      }

         getNationaliteById(nationaliteId?: number): Observable<{ data: Nationalite }> {
           return this.http.get<{ data: Nationalite }>(`${this.apiUrl}/nationalite/${nationaliteId}`);
         }
}
