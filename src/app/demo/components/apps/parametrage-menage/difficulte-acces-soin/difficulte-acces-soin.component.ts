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
import { SplitterModule } from 'primeng/splitter';
import { Table, TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Besoins } from 'src/app/demo/api/besoint';
import { BesoinsUrgentService } from 'src/app/demo/service/besoinsurgent.service';
import { CommuneService } from 'src/app/demo/service/commune.service';
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { Difficulte } from 'src/app/demo/api/difficulte';
import { DifficulteService } from 'src/app/demo/service/difficulte.service';

@Component({
  selector: 'app-difficulte-acces-soin',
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
    ReactiveFormsModule,
    SplitterModule
  ],
  providers: [MessageService, ConfirmationService],  templateUrl: './difficulte-acces-soin.component.html',
  styleUrl: './difficulte-acces-soin.component.scss'
})
export class DifficulteAccesSoinComponent {


  difficultes!:Difficulte[];
  difficulte!:Difficulte;
  openDialog:boolean=false;
  submitted: boolean = false;
  deleteProductDialog: boolean = false;
  detailsDialog:boolean=false;

  constructor(
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    public diffficulteService:DifficulteService,
    ) { }

    ngOnInit() {
      this.getDifficulteAll();
   }

  getDifficulteAll(){
    this.diffficulteService.getAllDifficulte().subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.difficultes=result.data;
          
        },
        complete:()=>{},
        error:(error)=>{
          console.log(error)
        }
      }
    )
  
  }

  saveDifficulte(){
    console.log(this.difficulte)
    if(this.difficulte.id){
      console.log("_--------------------Edit-------------------------")
      this.diffficulteService.editDifficulte(this.difficulte).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getDifficulteAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      })
    }
    else{
      console.log("_--------------------Create-------------------------")

      this.diffficulteService.createDifficulte(this.difficulte).subscribe({
        next:(result)=>{
          console.log(result);
          this.openDialog=false;
          this.getDifficulteAll()
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
      })
    }
   
    
  }

  detailsDifficulte(difficulte:Difficulte){
    this.detailsDialog=true;
    this.difficulte=difficulte;
  }

  onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}

fermerModal(){
  this.openDialog=false;
}

  openNew(){
    this.difficulte={};
    this.openDialog=true;
  
  }

  editdifficulte(difficulte:Difficulte){
    this.difficulte=difficulte;
    this.openDialog=true;
  }
  
  
  
 

  deletedifficulte(difficulte:Difficulte){
   this.difficulte=difficulte;
   this.deleteProductDialog = true;


  }

  confirmDelete() {
    this.deleteProductDialog = false;
    this.diffficulteService.deleteDifficulte(this.difficulte.id || 0).subscribe(
      {
        next:(result)=>{
          console.log(result);
          this.getDifficulteAll();
        },
        complete:()=>{},
        error:(erreur)=>{
          console.log(erreur)
        }
  
      }
    )
    this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
}

}
