import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { NiveauInstruction } from '../api/niveau-instruction';

@Injectable({
  providedIn: 'root'
})
export class NiveauinstructionService {

  
  private apiUrl = environment.apiUrl;  

  constructor(private http: HttpClient) { }


  getAllNiveau():Observable<{ data: NiveauInstruction[] }> {
    return this.http.get<{ data: NiveauInstruction[] }>(`${this.apiUrl}/niveauinstruction`)
  }


  createNiveau(element:NiveauInstruction):Observable<NiveauInstruction>{
    console.log(element)
    return this.http.post<NiveauInstruction>(`${this.apiUrl}/niveauinstruction`,element);

  }

  editNiveau(element:NiveauInstruction):Observable<NiveauInstruction>{
    console.log(element)
    return this.http.put<NiveauInstruction>(`${this.apiUrl}/niveauinstruction`,element);

  }

 
  deleteNiveau(niveauId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/niveauinstruction/${niveauId}`);
  }


  getNiveauById(niveauId?: number): Observable<{ data: NiveauInstruction }> {
    return this.http.get<{ data: NiveauInstruction }>(`${this.apiUrl}/niveauinstruction/${niveauId}`);
  }
}
