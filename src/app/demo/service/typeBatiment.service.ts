import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { Classe } from '../api/classe';
import { TypeDocument } from '../api/typedocument';
import { TypeBatiment } from '../api/typebatiment';

@Injectable({
  providedIn: 'root'
})
export class TypeBatimentService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllTypeBatiment():Observable<{ data: TypeBatiment[] }> {
    return this.http.get<{ data: TypeBatiment[] }>(`${this.apiUrl}/typebatiment`)
  }

  createTypeBatiment(element:TypeBatiment):Observable<TypeBatiment>{
    console.log(element)
    return this.http.post<TypeBatiment>(`${this.apiUrl}/typebatiment`,element);

  }

  editTypedBatiment(element:TypeBatiment):Observable<TypeBatiment>{
    console.log(element)
    return this.http.put<TypeBatiment>(`${this.apiUrl}/typebatiment`,element);

  }

 
  deleteTypeBatiment(typebatimentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/typebatiment/${typebatimentId}`);
  }


  getTypeBatimentById(typebatimentId: number): Observable<{ data: TypeBatiment }> {
    return this.http.get<{ data: TypeBatiment }>(`${this.apiUrl}/typebatiment/${typebatimentId}`);
  }

  
  
  
}
