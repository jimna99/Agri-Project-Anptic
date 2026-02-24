import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { Province } from 'src/app/demo/api/province';
import { Commune } from 'src/app/demo/api/commune';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ProvinceService } from 'src/app/demo/service/province.service';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { Statutmatrimoniale } from 'src/app/demo/api/statut-matrimoniale';
import { MatrimonialService } from 'src/app/demo/service/matrimonial.service';

@Component({
  selector: 'app-statut-matrimoniale',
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
  templateUrl: './statut-matrimoniale.component.html',
  styleUrl: './statut-matrimoniale.component.scss',
  providers: [MessageService, ConfirmationService],
})
export class StatutMatrimonialeComponent {

  
  matri:Statutmatrimoniale={};
  openDialog:boolean=false;
  submitted: boolean = false;
  matris:Statutmatrimoniale[]=[];
  deleteMatriDialog: boolean = false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public provinceService:ProvinceService,
    public communeService:CommuneService,
    public matriService:MatrimonialService,
  ) { }

    ngOnInit() {
      this.getmatris();
   }



   getmatris(){
    this.matriService.getAllMatris().subscribe({
        next:(result)=>{
            console.log(result)
            this.matris=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
}

   showDialog() {
    this.matri = {};
    this.submitted = false;
    this.openDialog = true;
  }
  
  
   hideDialog() {
    this.openDialog = false;
    this.submitted = false;
  }
  
  
  create(){
    console.log("user",this.matri);
      if(this.matri.id){
        this.matriService.editMatri(this.matri).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
              this.getmatris();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
    
          }
        })
      }
      else{
        this.matri.etat = false;
        this.matriService.createMatri(this.matri).subscribe({
          next:(result)=>{
              console.log(result);
              this.openDialog=false;
              this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
              this.getmatris();
          },
          complete:()=>{},
          error:(error)=>{
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
    
          }
        })
      }
    
    }
  
  
    editUser(matri: Statutmatrimoniale) {
      this.matri = matri
      this.openDialog = true;
    }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}


deleteMatri(matri: Statutmatrimoniale) {
  this.deleteMatriDialog = true;
  this.matri = { ...matri };

}

confirmDelete() {
this.deleteMatriDialog = false;

  
    this.matriService.deleteMatri(Number(this.matri.id)).subscribe({
      next:(result)=>{
        this.getmatris();
        this.messageService.add({severity:'info', summary:'Confirmed', detail:'L\'element a tété archivé avec succès'});
      },
      complete:()=>{},
      error:(error)=>{}
    })

  
  



}


  openNew(){
    this.openDialog=true;
  }


}
