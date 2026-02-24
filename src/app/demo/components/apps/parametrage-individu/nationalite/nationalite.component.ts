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
import { Nationalite } from 'src/app/demo/api/nationalite';
import { NationaliteService } from 'src/app/demo/service/nationalite.service';

@Component({
  selector: 'app-nationalite',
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
  templateUrl: './nationalite.component.html',
  styleUrl: './nationalite.component.scss'
})
export class NationaliteComponent {

          nationalites!:Nationalite[];
          nationalite!:Nationalite;
          openDialog:boolean=false;
          submitted: boolean = false;
          deleteProductDialog: boolean = false;
          detailsDialog:boolean=false;
  
    constructor(
              private messageService: MessageService,
              private confirmationService: ConfirmationService,
              public nationaliteService:NationaliteService) { }

              ngOnInit() {
                this.getNationaliteAll();
             }

             hideDialog() {
              this.openDialog = false;
              this.submitted = false;
            }

            showDialog() {
              this.nationalite = {};
              this.submitted = false;
              this.openDialog = true;
            }
  
             getNationaliteAll(){
              this.nationaliteService.getAllNationalites().subscribe(
                {
                  next:(result)=>{
                    console.log(result);
                    this.nationalites=result.data;
                    console.log(this.nationalite)
                  },
                  complete:()=>{},
                  error:(error)=>{
                    console.log(error)
                  }
                }
              )
             }


             create(){
              console.log("user",this.nationalite);
                if(this.nationalite.id){
                  this.nationaliteService.editNationalite(this.nationalite).subscribe({
                    next:(result)=>{
                        console.log(result);
                        this.openDialog=false;
                        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                        this.getNationaliteAll();
                    },
                    complete:()=>{},
                    error:(error)=>{
                        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
              
                    }
                  })
                }
                else{
                  this.nationalite.etat = false;
                  this.nationaliteService.createNationalite(this.nationalite).subscribe({
                    next:(result)=>{
                        console.log(result);
                        this.openDialog=false;
                        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                        this.getNationaliteAll();
                    },
                    complete:()=>{},
                    error:(error)=>{
                        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
              
                    }
                  })
                }
              
              }
  

              editNationalites(nationalite: Nationalite) {
                    this.nationalite = nationalite
                    this.openDialog = true;
                  }
  
    onGlobalFilter(table: Table, event: Event) {
      table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
    }

    openNew(){
      this.openDialog=true;
    }


                  deleteNationalite(nationalite:Nationalite){
                            this.nationalite=nationalite;
                            this.deleteProductDialog = true;
                         
                           }
                         
                           confirmDelete() {
                            this.deleteProductDialog = false;
                            this.nationaliteService.deleteNationalite(this.nationalite.id || 0).subscribe({
                                next: (result) => {
                                    console.log(result);
                                    this.getNationaliteAll();
                                    this.messageService.add({ 
                                        severity: 'success', 
                                        summary: 'Successful', 
                                        detail: 'Nationalité Supprimée', 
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
