import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environnement/environment';
import { Statutmatrimoniale } from '../api/statut-matrimoniale';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MatrimonialService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllMatris():Observable<{ data: Statutmatrimoniale[] }> {
    return this.http.get<{ data: Statutmatrimoniale[] }>(`${this.apiUrl}/statutmatrimonial`)
  }


  createMatri(element:Statutmatrimoniale):Observable<Statutmatrimoniale>{
    console.log(element)
    return this.http.post<Statutmatrimoniale>(`${this.apiUrl}/statutmatrimonial`,element);

  }

  editMatri(element:Statutmatrimoniale):Observable<Statutmatrimoniale>{
    console.log(element)
    return this.http.put<Statutmatrimoniale>(`${this.apiUrl}/statutmatrimonial`,element);

  }

 
  deleteMatri(matriId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/statutmatrimonial/${matriId}`);
  }


  getMatriById(matriId?: number): Observable<{ data: Statutmatrimoniale }> {
    return this.http.get<{ data: Statutmatrimoniale }>(`${this.apiUrl}/statutmatrimonial/${matriId}`);
  }
}
