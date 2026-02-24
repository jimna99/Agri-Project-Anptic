import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { et } from '@fullcalendar/core/internal-common';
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
import { EtatHabita } from 'src/app/demo/api/etatHabita';
import { CrudRoutingModule } from 'src/app/demo/components/pages/crud/crud-routing.module';
import { EtatHabitaService } from 'src/app/demo/service/etatHabita.service';

@Component({
  selector: 'app-etat-habita',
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
  templateUrl: './etat-habita.component.html',
  styleUrl: './etat-habita.component.scss'
})
export class EtatHabitaComponent {
  etats!:EtatHabita[];
  etat!:EtatHabita;
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  detailsDialog:boolean=false;

constructor(
      private messageService: MessageService,
      private confirmationService: ConfirmationService,
      public etatService:EtatHabitaService) { }

      ngOnInit() {
        this.getLienAll();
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

    getLienAll(){
      this.etatService.getAlletatHabita().subscribe(
        {
          next:(result)=>{
            console.log(result);
            this.etats=result.data;
            console.log(this.etats)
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
                       this.etatService.editetatHabita(this.etat).subscribe({
                         next:(result)=>{
                             console.log(result);
                             this.openDialog=false;
                             this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                             this.getLienAll();
                         },
                         complete:()=>{},
                         error:(error)=>{
                             this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
                   
                         }
                       })
                     }
                     else{
                       this.etat.etat = false;
                       this.etatService.createetatHabita(this.etat).subscribe({
                         next:(result)=>{
                             console.log(result);
                             this.openDialog=false;
                             this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                             this.getLienAll();
                         },
                         complete:()=>{},
                         error:(error)=>{
                             this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                   
                         }
                       })
                     }
                   
                   }
       
     
                   editLiens(etat: EtatHabita) {
                         this.etat = etat
                         this.openDialog = true;
                       }
       
         onGlobalFilter(table: Table, event: Event) {
           table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
         }
     
         openNew(){
           this.openDialog=true;
         }

         deleteLien(etat:EtatHabita){
            this.etat=etat;
            this.deleteProductDialog = true;
         
           }
         
           confirmDelete() {
            this.deleteProductDialog = false;
            this.etatService.deleteetatHabita(this.etat.id || 0).subscribe({
                next: (result) => {
                    console.log(result);
                    this.getLienAll();
                    this.messageService.add({ 
                        severity: 'success', 
                        summary: 'Successful', 
                        detail: 'Lien Supprimé', 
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
