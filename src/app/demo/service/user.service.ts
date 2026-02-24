import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Utilisateur } from '../api/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllUsers():Observable<{ data: Utilisateur[] }> {
    return this.http.get<{ data: Utilisateur[] }>(`${this.apiUrl}/user`)
  }


  createUser(element:Utilisateur):Observable<Utilisateur>{
    console.log(element)
    return this.http.post<Utilisateur>(`${this.apiUrl}/user`,element);

  }

  editUser(element:Utilisateur):Observable<Utilisateur>{
    console.log(element)
    return this.http.put<Utilisateur>(`${this.apiUrl}/user`,element);

  }

 
  deleteUser(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/user/${userId}`);
  }


  getUserById(userId: number): Observable<{ data: Utilisateur }> {
    return this.http.get<{ data: Utilisateur }>(`${this.apiUrl}/user/${userId}`);
  }
  
  
  
}
