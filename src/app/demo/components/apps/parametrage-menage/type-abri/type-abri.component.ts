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
import { Typeabri } from 'src/app/demo/api/typeabri';
import { TypeabriService } from 'src/app/demo/service/typeabri.service';

@Component({
  selector: 'app-type-abri',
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
  templateUrl: './type-abri.component.html',
  styleUrl: './type-abri.component.scss'
})
export class TypeAbriComponent {

                      typeabris!:Typeabri[];
                      typeabri!:Typeabri;
                      openDialog:boolean=false;
                      submitted: boolean = false;
                      deleteProductDialog: boolean = false;
                      detailsDialog:boolean=false;
              
                constructor(
                          private messageService: MessageService,
                          private confirmationService: ConfirmationService,
                          public typeabriService:TypeabriService) { }
            
                          ngOnInit() {
                            this.getTypeabriAll();
                         }
        
                         hideDialog() {
                          this.openDialog = false;
                          this.submitted = false;
                        }
            
                        showDialog() {
                          this.typeabri = {};
                          this.submitted = false;
                          this.openDialog = true;
                        }
          
                        getTypeabriAll(){
                          this.typeabriService.getAllTypeabris().subscribe(
                            {
                              next:(result)=>{
                                console.log(result);
                                this.typeabris=result.data;
                                console.log(this.typeabri)
                              },
                              complete:()=>{},
                              error:(error)=>{
                                console.log(error)
                              }
                            }
                          )
                         }
                               create(){
                                     console.log("user",this.typeabri);
                                       if(this.typeabri.id){
                                         this.typeabriService.editTypeabri(this.typeabri).subscribe({
                                           next:(result)=>{
                                               console.log(result);
                                               this.openDialog=false;
                                               this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                                               this.getTypeabriAll();
                                           },
                                           complete:()=>{},
                                           error:(error)=>{
                                               this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                                     
                                           }
                                         })
                                       }
                                       else{
                                         this.typeabri.etat = false;
                                         this.typeabriService.createTypeabri(this.typeabri).subscribe({
                                           next:(result)=>{
                                               console.log(result);
                                               this.openDialog=false;
                                               this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                                               this.getTypeabriAll();
                                           },
                                           complete:()=>{},
                                           error:(error)=>{
                                               this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                                     
                                           }
                                         })
                                       }
                                     
                                     }
                         
                       
                                     editTypeabri(typeabri: Typeabri) {
                                           this.typeabri = typeabri
                                           this.openDialog = true;
                                         }
                         
                           onGlobalFilter(table: Table, event: Event) {
                             table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
                           }
                       
                           openNew(){
                             this.openDialog=true;
                           }
        
                           deleteTypeabri(typeabri:Typeabri){
                              this.typeabri=typeabri;
                              this.deleteProductDialog = true;
                           
                             }
                           
                             confirmDelete() {
                              this.deleteProductDialog = false;
                              this.typeabriService.deleteTypeabri(this.typeabri.id || 0).subscribe({
                                  next: (result) => {
                                      console.log(result);
                                      this.getTypeabriAll();
                                      this.messageService.add({ 
                                          severity: 'success', 
                                          summary: 'Successful', 
                                          detail: 'Type abri Supprimée', 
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
