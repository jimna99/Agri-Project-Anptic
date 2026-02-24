import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environnement/environment';
import { Article } from '../api/article';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  private apiUrl = environment.apiUrl;  
   
     constructor(private http: HttpClient) { }
   
     getAllArticles():Observable<{ data: Article[] }> {
         return this.http.get<{ data: Article[] }>(`${this.apiUrl}/article`)
       }
   
       createArticle(element:Article):Observable<Article>{
           console.log(element)
           return this.http.post<Article>(`${this.apiUrl}/article`,element);
       
         }
       
         editArticle(element:Article):Observable<Article>{
           console.log(element)
           return this.http.put<Article>(`${this.apiUrl}/article`,element);
       
         }
  
         deleteArticle(articleId: number): Observable<void> {
          return this.http.delete<void>(`${this.apiUrl}/article/${articleId}`);
        }
  
           getArticleById(articleId: number): Observable<{ data: Article }> {
             return this.http.get<{ data: Article }>(`${this.apiUrl}/article/${articleId}`);
           }
}
