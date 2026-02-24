import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { RippleModule } from 'primeng/ripple';
import { Table, TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Product } from 'src/app/demo/api/product';
import { ProductService } from 'src/app/demo/service/product.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { Article } from 'src/app/demo/api/article';
import { ArticleService } from 'src/app/demo/service/article.service';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [
    CommonModule,
		CrudRoutingModule,
		TableModule,
		FileUploadModule,
		FormsModule,
		ButtonModule,
		RippleModule,
		ToastModule,
		ToolbarModule,
		RatingModule,
		InputTextModule,
		InputTextareaModule,
		DropdownModule,
		RadioButtonModule,
		InputNumberModule,
		DialogModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './article.component.html',
  styleUrl: './article.component.scss'
})
export class ArticleComponent {

  
                articles!:Article[];
                article!:Article;
                openDialog:boolean=false;
                submitted: boolean = false;
                deleteProductDialog: boolean = false;
                detailsDialog:boolean=false;
        
          constructor(
                    private messageService: MessageService,
                    private confirmationService: ConfirmationService,
                    public articleService:ArticleService) { }
      
                    ngOnInit() {
                      this.getArticleAll();
                   }
  
                   hideDialog() {
                    this.openDialog = false;
                    this.submitted = false;
                  }
      
                  showDialog() {
                    this.article = {};
                    this.submitted = false;
                    this.openDialog = true;
                  }
    
                  getArticleAll(){
                    this.articleService.getAllArticles().subscribe(
                      {
                        next:(result)=>{
                          console.log(result);
                          this.articles=result.data;
                          console.log(this.article)
                        },
                        complete:()=>{},
                        error:(error)=>{
                          console.log(error)
                        }
                      }
                    )
                   }
                         create(){
                               console.log("user",this.article);
                                 if(this.article.id){
                                   this.articleService.editArticle(this.article).subscribe({
                                     next:(result)=>{
                                         console.log(result);
                                         this.openDialog=false;
                                         this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                                         this.getArticleAll();
                                     },
                                     complete:()=>{},
                                     error:(error)=>{
                                         this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                               
                                     }
                                   })
                                 }
                                 else{
                                   this.article.etat = false;
                                   this.articleService.createArticle(this.article).subscribe({
                                     next:(result)=>{
                                         console.log(result);
                                         this.openDialog=false;
                                         this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                                         this.getArticleAll();
                                     },
                                     complete:()=>{},
                                     error:(error)=>{
                                         this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                               
                                     }
                                   })
                                 }
                               
                               }
                   
                 
                               editArticle(article: Article) {
                                     this.article = article
                                     this.openDialog = true;
                                   }
                   
                     onGlobalFilter(table: Table, event: Event) {
                       table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
                     }
                 
                     openNew(){
                       this.openDialog=true;
                     }
  
                     deleteArticle(article:Article){
                        this.article=article;
                        this.deleteProductDialog = true;
                     
                       }
                     
                       confirmDelete() {
                        this.deleteProductDialog = false;
                        this.articleService.deleteArticle(this.article.id || 0).subscribe({
                            next: (result) => {
                                console.log(result);
                                this.getArticleAll();
                                this.messageService.add({ 
                                    severity: 'success', 
                                    summary: 'Successful', 
                                    detail: 'Vulnerabilité Supprimée', 
                                    life: 3000 
                                });
                            },
                            error: (erreur) => {
                                console.log(erreur);
                                this.messageService.add({ 
                                    severity: 'error', 
                                    summary: 'Error', 
                                    detail: 'Échec de la suppression', 
                                    life: 3000 
                                });
                            }
                        });
                    }

}
