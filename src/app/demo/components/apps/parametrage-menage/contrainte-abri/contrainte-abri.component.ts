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
import { Contrainteabri } from 'src/app/demo/api/contrainteabri';
import { ContrainteabriService } from 'src/app/demo/service/contrainteabri.service';

@Component({
  selector: 'app-contrainte-abri',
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
  providers:[MessageService, ConfirmationService],
  templateUrl: './contrainte-abri.component.html',
  styleUrl: './contrainte-abri.component.scss'
})
export class ContrainteAbriComponent {

                  contrainteabris!:Contrainteabri[];
                  contrainteabri!:Contrainteabri;
                  openDialog:boolean=false;
                  submitted: boolean = false;
                  deleteProductDialog: boolean = false;
                  detailsDialog:boolean=false;
          
            constructor(
                      private messageService: MessageService,
                      private confirmationService: ConfirmationService,
                      public contrainteabriService:ContrainteabriService) { }
        
                      ngOnInit() {
                        this.getContrainteabriAll();
                     }
    
                     hideDialog() {
                      this.openDialog = false;
                      this.submitted = false;
                    }
        
                    showDialog() {
                      this.contrainteabri = {};
                      this.submitted = false;
                      this.openDialog = true;
                    }
      
                    getContrainteabriAll(){
                      this.contrainteabriService.getAllContrainteabris().subscribe(
                        {
                          next:(result)=>{
                            console.log(result);
                            this.contrainteabris=result.data;
                            console.log(this.contrainteabri)
                          },
                          complete:()=>{},
                          error:(error)=>{
                            console.log(error)
                          }
                        }
                      )
                     }
                           create(){
                                 console.log("user",this.contrainteabri);
                                   if(this.contrainteabri.id){
                                     this.contrainteabriService.editContrainteabri(this.contrainteabri).subscribe({
                                       next:(result)=>{
                                           console.log(result);
                                           this.openDialog=false;
                                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                                           this.getContrainteabriAll();
                                       },
                                       complete:()=>{},
                                       error:(error)=>{
                                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                                 
                                       }
                                     })
                                   }
                                   else{
                                     this.contrainteabri.etat = false;
                                     this.contrainteabriService.createContrainteabri(this.contrainteabri).subscribe({
                                       next:(result)=>{
                                           console.log(result);
                                           this.openDialog=false;
                                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                                           this.getContrainteabriAll();
                                       },
                                       complete:()=>{},
                                       error:(error)=>{
                                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                                 
                                       }
                                     })
                                   }
                                 
                                 }
                     
                   
                                 editContrainteabri(contrainteabri: Contrainteabri) {
                                       this.contrainteabri = contrainteabri
                                       this.openDialog = true;
                                     }
                     
                       onGlobalFilter(table: Table, event: Event) {
                         table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
                       }
                   
                       openNew(){
                         this.openDialog=true;
                       }
    
                       deleteContrainteabri(contrainteabri:Contrainteabri){
                          this.contrainteabri=contrainteabri;
                          this.deleteProductDialog = true;
                       
                         }
                       
                         confirmDelete() {
                          this.deleteProductDialog = false;
                          this.contrainteabriService.deleteContrainteabri(this.contrainteabri.id || 0).subscribe({
                              next: (result) => {
                                  console.log(result);
                                  this.getContrainteabriAll();
                                  this.messageService.add({ 
                                      severity: 'success', 
                                      summary: 'Successful', 
                                      detail: 'Containte abri Supprimée', 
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
