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
import { TableModule, Table } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Vulnerabilite } from 'src/app/demo/api/vulnerabilite';
import { VulnearbilteindividuelleService } from 'src/app/demo/service/vulnearbilteindividuelle.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';

import { EtathabitationService } from 'src/app/demo/service/etathabitation.service';
import { Etathabitation } from 'src/app/demo/api/etathabitation';


@Component({
  selector: 'app-etat-habitation',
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
  templateUrl: './etat-habitation.component.html',
  styleUrl: './etat-habitation.component.scss'
})
export class EtatHabitationComponent {

  etats!:Etathabitation[];
  etat!:Etathabitation;
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  detailsDialog:boolean=false;

constructor(
      private messageService: MessageService,
      private confirmationService: ConfirmationService,
      public etatService:EtathabitationService) { }

      ngOnInit() {
        this.getVulnerabiliteAll();
     }

     hideDialog() {
      this.openDialog = false;
      this.submitted = false;
    }

    showDialog() {
      this.etat = {};
      this.submitted = false;
      this.openDialog = true;
    }

    getVulnerabiliteAll(){
      this.etatService.getAllVulnerabilites().subscribe(
        {
          next:(result)=>{
            console.log(result);
            this.etats=result.data;
            console.log(this.etat)
          },
          complete:()=>{},
          error:(error)=>{
            console.log(error)
          }
        }
      )
     }
           create(){
                 console.log("user",this.etat);
                   if(this.etat.id){
                     this.etatService.editVulnerabilite(this.etat).subscribe({
                       next:(result)=>{
                           console.log(result);
                           this.openDialog=false;
                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                           this.getVulnerabiliteAll();
                       },
                       complete:()=>{},
                       error:(error)=>{
                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                 
                       }
                     })
                   }
                   else{
                     this.etat.etat = false;
                     this.etatService.createVulnerabilite(this.etat).subscribe({
                       next:(result)=>{
                           console.log(result);
                           this.openDialog=false;
                           this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                           this.getVulnerabiliteAll();
                       },
                       complete:()=>{},
                       error:(error)=>{
                           this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                 
                       }
                     })
                   }
                 
                 }
     
   
                 editVulnerabilites(etat: Etathabitation) {
                       this.etat = etat
                       this.openDialog = true;
                     }
     
       onGlobalFilter(table: Table, event: Event) {
         table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
       }
   
       openNew(){
         this.openDialog=true;
       }

       deleteVulnerabilite(etat:Etathabitation){
          this.etat=etat;
          this.deleteProductDialog = true;
       
         }
       
         confirmDelete() {
          this.deleteProductDialog = false;
          this.etatService.deleteVulnerabilite(this.etat.id || 0).subscribe({
              next: (result) => {
                  console.log(result);
                  this.getVulnerabiliteAll();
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


