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
import { Accessecole } from 'src/app/demo/api/accessecole';
import { AccessecoleService } from 'src/app/demo/service/accessecole.service';

@Component({
  selector: 'app-besoin-pour-acces-ecole',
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
  templateUrl: './besoin-pour-acces-ecole.component.html',
  styleUrl: './besoin-pour-acces-ecole.component.scss'
})
export class BesoinPourAccesEcoleComponent {

  
                  accessecoles!:Accessecole[];
                  accessecole!:Accessecole;
                  openDialog:boolean=false;
                  submitted: boolean = false;
                  deleteProductDialog: boolean = false;
                  detailsDialog:boolean=false;
          
            constructor(
                      private messageService: MessageService,
                      private confirmationService: ConfirmationService,
                      public accessecoleService:AccessecoleService) { }
        
                      ngOnInit() {
                        this.getAccessecoleAll();
                     }
    
                     hideDialog() {
                      this.openDialog = false;
                      this.submitted = false;
                    }
        
                    showDialog() {
                      this.accessecole = {};
                      this.submitted = false;
                      this.openDialog = true;
                    }
      
                    getAccessecoleAll(){
                      this.accessecoleService.getAllAccessecoles().subscribe(
                        {
                          next:(result)=>{
                            console.log(result);
                            this.accessecoles=result.data;
                            console.log(this.accessecole)
                          },
                          complete:()=>{},
                          error:(error)=>{
                            console.log(error)
                          }
                        }
                      )
                     }
                           create(){
                                 console.log("user",this.accessecole);
                                   if(this.accessecole.id){
                                     this.accessecoleService.editAccessecole(this.accessecole).subscribe({
                                       next:(result)=>{
                                           console.log(result);
                                           this.openDialog=false;
                                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                                           this.getAccessecoleAll();
                                       },
                                       complete:()=>{},
                                       error:(error)=>{
                                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                                 
                                       }
                                     })
                                   }
                                   else{
                                     this.accessecole.etat = false;
                                     this.accessecoleService.createAccessecole(this.accessecole).subscribe({
                                       next:(result)=>{
                                           console.log(result);
                                           this.openDialog=false;
                                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                                           this.getAccessecoleAll();
                                       },
                                       complete:()=>{},
                                       error:(error)=>{
                                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                                 
                                       }
                                     })
                                   }
                                 
                                 }
                     
                   
                                 editAccessecole(accessecole: Accessecole) {
                                       this.accessecole = accessecole
                                       this.openDialog = true;
                                     }
                     
                       onGlobalFilter(table: Table, event: Event) {
                         table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
                       }
                   
                       openNew(){
                         this.openDialog=true;
                       }
    
                       deleteAccessecole(accessecole:Accessecole){
                          this.accessecole=accessecole;
                          this.deleteProductDialog = true;
                       
                         }
                       
                         confirmDelete() {
                          this.deleteProductDialog = false;
                          this.accessecoleService.deleteAccessecole(this.accessecole.id || 0).subscribe({
                              next: (result) => {
                                  console.log(result);
                                  this.getAccessecoleAll();
                                  this.messageService.add({ 
                                      severity: 'success', 
                                      summary: 'Successful', 
                                      detail: 'Besoin pour acces école Supprimée', 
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
