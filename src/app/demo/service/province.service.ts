import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';
import { Province } from '../api/province';

@Injectable({
  providedIn: 'root'
})
export class ProvinceService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllProvince():Observable<{ data: Province[] }> {
    return this.http.get<{ data: Province[] }>(`${this.apiUrl}/province`)
  }

  getProvinceById(idProvince:number):Observable<{data:Province}>
  {
    return this.http.get<{data:Province}>(`${this.apiUrl}/province/${idProvince}`)
  }

  
  
}
