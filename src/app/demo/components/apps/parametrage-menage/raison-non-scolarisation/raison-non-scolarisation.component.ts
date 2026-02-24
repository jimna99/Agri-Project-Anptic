import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { Niveauscolaire } from 'src/app/demo/api/niveau-scolaire';
import { NiveauscolaireService } from 'src/app/demo/service/niveauscolaire.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { Raisonnonscolarisation } from 'src/app/demo/api/raison-non-scolarisation';
import { RaisonnonscolarisationService } from 'src/app/demo/service/raisonnonscolarisation.service';

@Component({
  selector: 'app-raison-non-scolarisation',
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
		DialogModule,
    ReactiveFormsModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './raison-non-scolarisation.component.html',
  styleUrl: './raison-non-scolarisation.component.scss'
})
export class RaisonNonScolarisationComponent {


  raison:Raisonnonscolarisation={};
  openDialog:boolean=false;
  submitted: boolean = false;
  raisons:Raisonnonscolarisation[]=[];
  deleteRaisonDialog: boolean = false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    
    public raisonService:RaisonnonscolarisationService,
  ) { }

    ngOnInit() {
      this.getraisons();
   }



   getraisons(){
    this.raisonService.getAllscolarisation().subscribe({
        next:(result)=>{
            console.log(result)
            this.raisons=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
}

   showDialog() {
    this.raison = {};
    this.submitted = false;
    this.openDialog = true;
  }
  
  
   hideDialog() {
    this.openDialog = false;
    this.submitted = false;
  }
  
  
  create(){
    console.log("user",this.raison);
      if(this.raison.id){
        this.raisonService.editscolarisation(this.raison).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
              this.getraisons();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
    
          }
        })
      }
      else{
        this.raison.etat = false;
        this.raisonService.createscolarisationu(this.raison).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
              this.getraisons();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
    
          }
        })
      }
    
    }
  
  
    editUser(raison: Raisonnonscolarisation) {
      this.raison = raison
      this.openDialog = true;
    }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}


deleteraison(raison: Raisonnonscolarisation) {
  this.deleteRaisonDialog = true;
  this.raison = { ...raison };

}

confirmDelete() {
this.deleteRaisonDialog = false;

  
    this.raisonService.deletescolarisation(Number(this.raison.id)).subscribe({
      next:(result)=>{
        this.getraisons();
        this.messageService.add({severity:'info', summary:'Confirmed', detail:'L\'element a tété archivé avec succès'});
      },
      complete:()=>{},
      error:(error)=>{}
    })

  
  



}


  

}
