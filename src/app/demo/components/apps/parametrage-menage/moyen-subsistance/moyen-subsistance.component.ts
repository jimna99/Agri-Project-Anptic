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
import { Moyensubsistance } from 'src/app/demo/api/moyensubsistance';
import { MoyensubsistanceService } from 'src/app/demo/service/moyensubsistance.service';

@Component({
  selector: 'app-moyen-subsistance',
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
  templateUrl: './moyen-subsistance.component.html',
  styleUrl: './moyen-subsistance.component.scss'
})
export class MoyenSubsistanceComponent {

                  moyensubsistances!:Moyensubsistance[];
                  moyensubsistance!:Moyensubsistance;
                  openDialog:boolean=false;
                  submitted: boolean = false;
                  deleteProductDialog: boolean = false;
                  detailsDialog:boolean=false;
          
            constructor(
                      private messageService: MessageService,
                      private confirmationService: ConfirmationService,
                      public moyensubsistanceService:MoyensubsistanceService) { }
        
                      ngOnInit() {
                        this.getMoyensubsistanceServiceAll();
                     }
    
                     hideDialog() {
                      this.openDialog = false;
                      this.submitted = false;
                    }
        
                    showDialog() {
                      this.moyensubsistance = {};
                      this.submitted = false;
                      this.openDialog = true;
                    }
      
                    getMoyensubsistanceServiceAll(){
                      this.moyensubsistanceService.getAllMoyensubsistances().subscribe(
                        {
                          next:(result)=>{
                            console.log(result);
                            this.moyensubsistances=result.data;
                            console.log(this.moyensubsistance)
                          },
                          complete:()=>{},
                          error:(error)=>{
                            console.log(error)
                          }
                        }
                      )
                     }
                           create(){
                                 console.log("user",this.moyensubsistance);
                                   if(this.moyensubsistance.id){
                                     this.moyensubsistanceService.editMoyensubsistance(this.moyensubsistance).subscribe({
                                       next:(result)=>{
                                           console.log(result);
                                           this.openDialog=false;
                                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                                           this.getMoyensubsistanceServiceAll();
                                       },
                                       complete:()=>{},
                                       error:(error)=>{
                                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                                 
                                       }
                                     })
                                   }
                                   else{
                                     this.moyensubsistance.etat = false;
                                     this.moyensubsistanceService.createMoyensubsistance(this.moyensubsistance).subscribe({
                                       next:(result)=>{
                                           console.log(result);
                                           this.openDialog=false;
                                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                                           this.getMoyensubsistanceServiceAll();
                                       },
                                       complete:()=>{},
                                       error:(error)=>{
                                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                                 
                                       }
                                     })
                                   }
                                 
                                 }
                     
                   
                                 editMoyensubsistance(moyensubsistance: Moyensubsistance) {
                                       this.moyensubsistance = moyensubsistance
                                       this.openDialog = true;
                                     }
                     
                       onGlobalFilter(table: Table, event: Event) {
                         table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
                       }
                   
                       openNew(){
                         this.openDialog=true;
                       }
    
                       deleteMoyensubsistance(moyensubsistance:Moyensubsistance){
                          this.moyensubsistance=moyensubsistance;
                          this.deleteProductDialog = true;
                       
                         }
                       
                         confirmDelete() {
                          this.deleteProductDialog = false;
                          this.moyensubsistanceService.deleteMoyensubsistance(this.moyensubsistance.id || 0).subscribe({
                              next: (result) => {
                                  console.log(result);
                                  this.getMoyensubsistanceServiceAll();
                                  this.messageService.add({ 
                                      severity: 'success', 
                                      summary: 'Successful', 
                                      detail: 'Moyen subsistance Supprimée', 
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
