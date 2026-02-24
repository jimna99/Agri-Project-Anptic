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
import { Incidentsurenfant } from 'src/app/demo/api/incidentsurenfant';
import { IncidentsurenfantService } from 'src/app/demo/service/incidentsurenfant.service';

@Component({
  selector: 'app-incident-sur-enfant',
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
  templateUrl: './incident-sur-enfant.component.html',
  styleUrl: './incident-sur-enfant.component.scss'
})
export class IncidentSurEnfantComponent {

                    incidentsurenfants!:Incidentsurenfant[];
                    incidentsurenfant!:Incidentsurenfant;
                    openDialog:boolean=false;
                    submitted: boolean = false;
                    deleteProductDialog: boolean = false;
                    detailsDialog:boolean=false;
            
              constructor(
                        private messageService: MessageService,
                        private confirmationService: ConfirmationService,
                        public incidentsurenfantService:IncidentsurenfantService) { }
          
                        ngOnInit() {
                          this.getIncidentsurenfantAll();
                       }
      
                       hideDialog() {
                        this.openDialog = false;
                        this.submitted = false;
                      }
          
                      showDialog() {
                        this.incidentsurenfant = {};
                        this.submitted = false;
                        this.openDialog = true;
                      }
        
                      getIncidentsurenfantAll(){
                        this.incidentsurenfantService.getAllIncidentsurenfants().subscribe(
                          {
                            next:(result)=>{
                              console.log(result);
                              this.incidentsurenfants=result.data;
                              console.log(this.incidentsurenfant)
                            },
                            complete:()=>{},
                            error:(error)=>{
                              console.log(error)
                            }
                          }
                        )
                       }
                             create(){
                                   console.log("user",this.incidentsurenfant);
                                     if(this.incidentsurenfant.id){
                                       this.incidentsurenfantService.editIncidentsurenfant(this.incidentsurenfant).subscribe({
                                         next:(result)=>{
                                             console.log(result);
                                             this.openDialog=false;
                                             this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                                             this.getIncidentsurenfantAll();
                                         },
                                         complete:()=>{},
                                         error:(error)=>{
                                             this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                                   
                                         }
                                       })
                                     }
                                     else{
                                       this.incidentsurenfant.etat = false;
                                       this.incidentsurenfantService.createIncidentsurenfant(this.incidentsurenfant).subscribe({
                                         next:(result)=>{
                                             console.log(result);
                                             this.openDialog=false;
                                             this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                                             this.getIncidentsurenfantAll();
                                         },
                                         complete:()=>{},
                                         error:(error)=>{
                                             this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                                   
                                         }
                                       })
                                     }
                                   
                                   }
                       
                     
                                   editIncidentsurenfant(incidentsurenfant: Incidentsurenfant) {
                                         this.incidentsurenfant = incidentsurenfant
                                         this.openDialog = true;
                                       }
                       
                         onGlobalFilter(table: Table, event: Event) {
                           table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
                         }
                     
                         openNew(){
                           this.openDialog=true;
                         }
      
                         deleteIncidentsurenfant(incidentsurenfant:Incidentsurenfant){
                            this.incidentsurenfant=incidentsurenfant;
                            this.deleteProductDialog = true;
                         
                           }
                         
                           confirmDelete() {
                            this.deleteProductDialog = false;
                            this.incidentsurenfantService.deleteIncidentsurenfant(this.incidentsurenfant.id || 0).subscribe({
                                next: (result) => {
                                    console.log(result);
                                    this.getIncidentsurenfantAll();
                                    this.messageService.add({ 
                                        severity: 'success', 
                                        summary: 'Successful', 
                                        detail: 'Incident sur enfant Supprimée', 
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
