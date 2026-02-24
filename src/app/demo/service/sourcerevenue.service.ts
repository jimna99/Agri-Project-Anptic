import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Sourcerevenue } from '../api/sourcerevenue';

@Injectable({
  providedIn: 'root'
})
export class SourcerevenueService {
 private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllSourcerevenue():Observable<{ data: Sourcerevenue[] }> {
    return this.http.get<{ data: Sourcerevenue[] }>(`${this.apiUrl}/sourcerevenu`)
  }


  createSourcerevenue(element:Sourcerevenue):Observable<Sourcerevenue>{
    console.log(element)
    return this.http.post<Sourcerevenue>(`${this.apiUrl}/sourcerevenu`,element);

  }

  editSourcerevenue(element:Sourcerevenue):Observable<Sourcerevenue>{
    console.log(element)
    return this.http.put<Sourcerevenue>(`${this.apiUrl}/sourcerevenu`,element);

  }

 
  deleteSourcerevenue(matriId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/sourcerevenu/${matriId}`);
  }


  getSourcerevenueiById(matriId: number): Observable<{ data: Sourcerevenue }> {
    return this.http.get<{ data: Sourcerevenue }>(`${this.apiUrl}/sourcerevenu/${matriId}`);
  }
}
