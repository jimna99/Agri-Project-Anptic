import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';
import { Commune } from '../api/commune';
import { Classe } from '../api/classe';
import { TypeDocument } from '../api/typedocument';
import { TypeConstruction } from '../api/typeconstruction';

@Injectable({
  providedIn: 'root'
})
export class TypeconstructionService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllTypeconstruction():Observable<{ data: TypeConstruction[] }> {
    return this.http.get<{ data: TypeConstruction[] }>(`${this.apiUrl}/typeconstruction`)
  }

  createTypeconstruction(element:TypeConstruction):Observable<TypeConstruction>{
    console.log(element)
    return this.http.post<TypeConstruction>(`${this.apiUrl}/typeconstruction`,element);

  }

  editTypeconstruction(element:TypeConstruction):Observable<TypeConstruction>{
    console.log(element)
    return this.http.put<TypeConstruction>(`${this.apiUrl}/typeconstruction`,element);

  }

 
  deleteTypeconstruction(typeconstructionId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/typeconstruction/${typeconstructionId}`);
  }


  getTypeconstructionById(typeconstructionId: number): Observable<{ data: TypeConstruction }> {
    return this.http.get<{ data: TypeConstruction }>(`${this.apiUrl}/typeconstruction/${typeconstructionId}`);
  }

  
  
}
