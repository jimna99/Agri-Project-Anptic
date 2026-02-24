import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { CategoriePdi } from '../api/categorie-pdi';

@Injectable({
  providedIn: 'root'
})
export class CategoriepdiService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllCatPdi():Observable<{ data: CategoriePdi[] }> {
    return this.http.get<{ data: CategoriePdi[] }>(`${this.apiUrl}/categoriepersonne`)
  }


  createCatPdi(element:CategoriePdi):Observable<CategoriePdi>{
    console.log(element)
    return this.http.post<CategoriePdi>(`${this.apiUrl}/categoriepersonne`,element);

  }

  editCatPdi(element:CategoriePdi):Observable<CategoriePdi>{
    console.log(element)
    return this.http.put<CategoriePdi>(`${this.apiUrl}/categoriepersonne`,element);

  }

 
  deleteCatPdi(CatPdiId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/categoriepersonne/${CatPdiId}`);
  }


  getCatPdiById(CatPdiId?: number): Observable<{ data: CategoriePdi }> {
    return this.http.get<{ data: CategoriePdi }>(`${this.apiUrl}/categoriepersonne/${CatPdiId}`);
  }
}
