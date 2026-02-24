import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Typeabri } from '../api/typeabri';

@Injectable({
  providedIn: 'root'
})
export class TypeabriService {

 private apiUrl = environment.apiUrl;  
     
       constructor(private http: HttpClient) { }
     
       getAllTypeabris():Observable<{ data: Typeabri[] }> {
           return this.http.get<{ data: Typeabri[] }>(`${this.apiUrl}/typeabri`)
         }
     
         createTypeabri(element:Typeabri):Observable<Typeabri>{
             console.log(element)
             return this.http.post<Typeabri>(`${this.apiUrl}/typeabri`,element);
         
           }
         
           editTypeabri(element:Typeabri):Observable<Typeabri>{
             console.log(element)
             return this.http.put<Typeabri>(`${this.apiUrl}/typeabri`,element);
         
           }
    
           deleteTypeabri(typeabriId: number): Observable<void> {
            return this.http.delete<void>(`${this.apiUrl}/typeabri/${typeabriId}`);
          }
    
             getTypeabriById(typeabriId: number): Observable<{ data: Typeabri }> {
               return this.http.get<{ data: Typeabri }>(`${this.apiUrl}/typeabri/${typeabriId}`);
             }
}
