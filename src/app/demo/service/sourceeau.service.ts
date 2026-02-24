import { Injectable } from '@angular/core';
import { Sourceeau } from '../api/source-eau';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';

@Injectable({
  providedIn: 'root'
})
export class SourceeauService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllSourceeau():Observable<{ data: Sourceeau[] }> {
    return this.http.get<{ data: Sourceeau[] }>(`${this.apiUrl}/sourceeau`)
  }


  createSourceeau(element:Sourceeau):Observable<Sourceeau>{
    console.log(element)
    return this.http.post<Sourceeau>(`${this.apiUrl}/sourceeau`,element);

  }

  editSourceeau(element:Sourceeau):Observable<Sourceeau>{
    console.log(element)
    return this.http.put<Sourceeau>(`${this.apiUrl}/sourceeau`,element);

  }

 
  deleteSourceeau(matriId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/sourceeau/${matriId}`);
  }


  getSourceeauriById(matriId: number): Observable<{ data: Sourceeau }> {
    return this.http.get<{ data: Sourceeau }>(`${this.apiUrl}/sourceeau/${matriId}`);
  }
}
