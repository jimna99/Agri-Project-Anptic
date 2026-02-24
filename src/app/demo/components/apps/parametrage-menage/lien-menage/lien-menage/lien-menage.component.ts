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
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { RippleModule } from 'primeng/ripple';
import { Table, TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Lien } from 'src/app/demo/api/lien';
import { LienMenage } from 'src/app/demo/api/lien-menage';
import { CrudRoutingModule } from 'src/app/demo/components/pages/crud/crud-routing.module';
import { LienMenageService } from 'src/app/demo/service/lien-menage.service';
import { LienService } from 'src/app/demo/service/lien.service';

@Component({
  selector: 'app-lien-menage',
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
    ProgressSpinnerModule,
		DialogModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './lien-menage.component.html',
  styleUrl: './lien-menage.component.scss'
})
export class LienMenageComponent {
  liens!:LienMenage[];
  lien!:LienMenage;
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  detailsDialog:boolean=false;
  loading:boolean=false;  

constructor(
      private messageService: MessageService,
      private confirmationService: ConfirmationService,
      public lienMenageService:LienMenageService) { }

      ngOnInit() {
        this.getLienAll();
     }

     hideDialog() {
      this.openDialog = false;
      this.submitted = false;
    }

    showDialog() {
      this.lien = {};
      this.submitted = false;
      this.openDialog = true;
    }

    getLienAll(){
      this.lienMenageService.getAllLienMenages().subscribe(
        {
          next:(result)=>{
            console.log(result);
            this.liens=result.data;
            console.log(this.lien)
          },
          complete:()=>{},
          error:(error)=>{
            console.log(error)
          }
        }
      )
     }

     create(){
                   console.log("user",this.lien);
                   this.loading=true;
                     if(this.lien.id){
                       this.lienMenageService.editLienMenage(this.lien).subscribe({
                         next:(result)=>{
                             console.log(result);
                             if(result){
                              this.openDialog=false;
                              this.loading=false;
                             }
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
                       this.lien.etat = false;
                       this.lienMenageService.createLienMenage(this.lien).subscribe({
                         next:(result)=>{
                             console.log(result);
                             if(result){
                              this.openDialog=false;
                              this.loading=false;
                              this.getLienAll();

                             }
                           
                             this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                         },
                         complete:()=>{},
                         error:(error)=>{
                             this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
                   
                         }
                       })
                     }
                   
                   }
       
     
                   editLiens(lien: Lien) {
                         this.lien = lien
                         this.openDialog = true;
                       }
       
         onGlobalFilter(table: Table, event: Event) {
           table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
         }
     
         openNew(){
           this.openDialog=true;
         }

         deleteLien(lien:Lien){
            this.lien=lien;
            this.deleteProductDialog = true;
         
           }
         
           confirmDelete() {
            this.deleteProductDialog = false;
            this.lienMenageService.deleteLienMenage(this.lien.id || 0).subscribe({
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
