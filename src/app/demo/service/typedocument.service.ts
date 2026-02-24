import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { Classe } from '../api/classe';
import { TypeDocument } from '../api/typedocument';

@Injectable({
  providedIn: 'root'
})
export class TypedocumentService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllTypedocument():Observable<{ data: TypeDocument[] }> {
    return this.http.get<{ data: TypeDocument[] }>(`${this.apiUrl}/typedocument`)
  }

  createTypedocument(element:TypeDocument):Observable<TypeDocument>{
    console.log(element)
    return this.http.post<TypeDocument>(`${this.apiUrl}/typedocument`,element);

  }

  editTypedocument(element:TypeDocument):Observable<TypeDocument>{
    console.log(element)
    return this.http.put<TypeDocument>(`${this.apiUrl}/typedocument`,element);

  }

 
  deleteTypedocument(typedocumentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/typedocument/${typedocumentId}`);
  }


  getTypedocumentById(typedocumentId: number): Observable<{ data: TypeDocument }> {
    return this.http.get<{ data: TypeDocument }>(`${this.apiUrl}/typedocument/${typedocumentId}`);
  }

  
  
}
