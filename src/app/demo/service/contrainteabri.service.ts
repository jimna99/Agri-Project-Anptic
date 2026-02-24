import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Contrainteabri } from '../api/contrainteabri';

@Injectable({
  providedIn: 'root'
})
export class ContrainteabriService {

 private apiUrl = environment.apiUrl;  
    
      constructor(private http: HttpClient) { }
    
      getAllContrainteabris():Observable<{ data: Contrainteabri[] }> {
          return this.http.get<{ data: Contrainteabri[] }>(`${this.apiUrl}/contrainteabri`)
        }
    
        createContrainteabri(element:Contrainteabri):Observable<Contrainteabri>{
            console.log(element)
            return this.http.post<Contrainteabri>(`${this.apiUrl}/contrainteabri`,element);
        
          }
        
          editContrainteabri(element:Contrainteabri):Observable<Contrainteabri>{
            console.log(element)
            return this.http.put<Contrainteabri>(`${this.apiUrl}/contrainteabri`,element);
        
          }
   
          deleteContrainteabri(contrainteabriId: number): Observable<void> {
           return this.http.delete<void>(`${this.apiUrl}/contrainteabri/${contrainteabriId}`);
         }
   
            getContrainteabriById(contrainteabriId: number): Observable<{ data: Contrainteabri }> {
              return this.http.get<{ data: Contrainteabri }>(`${this.apiUrl}/contrainteabri/${contrainteabriId}`);
            }
}
