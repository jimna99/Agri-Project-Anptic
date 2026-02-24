import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Region } from '../api/region';

@Injectable({
  providedIn: 'root'
})
export class RegionService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }

  getAllRegions():Observable<{ data: Region[] }> {
      return this.http.get<{ data: Region[] }>(`${this.apiUrl}/region`)
    }

    createRegion(element:Region):Observable<Region>{
        console.log(element)
        return this.http.post<Region>(`${this.apiUrl}/region`,element);
    
      }
    
      editRegion(element:Region):Observable<Region>{
        console.log(element)
        return this.http.put<Region>(`${this.apiUrl}/region/${element.id}`,element);
    
      }
}
