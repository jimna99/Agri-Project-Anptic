import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { Besoins } from '../api/besoint';

@Injectable({
  providedIn: 'root'
})
export class BesoinsUrgentService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllBesoinsurgent():Observable<{ data: Besoins[] }> {
    return this.http.get<{ data: Besoins[] }>(`${this.apiUrl}/besoinurgent`)
  }

  createBesoins(element:Besoins):Observable<Besoins>{
    console.log(element)
    return this.http.post<Besoins>(`${this.apiUrl}/besoinurgent`,element);

  }

  editBesoins(element:Besoins):Observable<Besoins>{
    console.log(element)
    return this.http.put<Besoins>(`${this.apiUrl}/besoinurgent`,element);

  }

 
  deleteBesoins(besoinurgentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/besoinurgent/${besoinurgentId}`);
  }


  
  
}
