import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Individu } from '../api/individu';

@Injectable({
  providedIn: 'root'
})
export class IndividuService {

  private apiUrl = environment.apiUrl;  
     
       constructor(private http: HttpClient) { }
     
       getAllIndividus():Observable<{ data: Individu[] }> {
           return this.http.get<{ data: Individu[] }>(`${this.apiUrl}/personne`)
         }
     
         createIndividu(element:Individu):Observable<Individu>{
             console.log(element)
             return this.http.post<Individu>(`${this.apiUrl}/personne`,element);
         
           }
         
           editIndividu(element:Individu):Observable<Individu>{
             console.log(element)
             return this.http.put<Individu>(`${this.apiUrl}/personne`,element);
         
           }
    
           deleteIndividu(individuId: number): Observable<void> {
            return this.http.delete<void>(`${this.apiUrl}/personne/${individuId}`);
          }
    
             getIndividuById(individuId?: number): Observable<{ data: Individu }> {
               return this.http.get<{ data: Individu }>(`${this.apiUrl}/personne/${individuId}`);
             }

              lireFichier(file: File): Promise<Uint8Array> {
                return new Promise((resolve, reject) => {
                  const reader = new FileReader();
                  reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
                  reader.onerror = reject;
                  reader.readAsArrayBuffer(file);
                });
              }
              
}
