import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Accessecole } from '../api/accessecole';

@Injectable({
  providedIn: 'root'
})
export class AccessecoleService {

 private apiUrl = environment.apiUrl;  
    
      constructor(private http: HttpClient) { }
    
      getAllAccessecoles():Observable<{ data: Accessecole[] }> {
          return this.http.get<{ data: Accessecole[] }>(`${this.apiUrl}/besoinpouraccesecole`)
        }
    
        createAccessecole(element:Accessecole):Observable<Accessecole>{
            console.log(element)
            return this.http.post<Accessecole>(`${this.apiUrl}/besoinpouraccesecole`,element);
        
          }
        
          editAccessecole(element:Accessecole):Observable<Accessecole>{
            console.log(element)
            return this.http.put<Accessecole>(`${this.apiUrl}/besoinpouraccesecole`,element);
        
          }
   
          deleteAccessecole(AccessecoleId: number): Observable<void> {
           return this.http.delete<void>(`${this.apiUrl}/besoinpouraccesecole/${AccessecoleId}`);
         }
   
            getAccessecoleById(AccessecoleId: number): Observable<{ data: Accessecole }> {
              return this.http.get<{ data: Accessecole }>(`${this.apiUrl}/besoinpouraccesecole/${AccessecoleId}`);
            }
}
