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
import { CrudRoutingModule } from '../../../pages/crud/crud-routing.module';
import { Sourcerevenue } from 'src/app/demo/api/sourcerevenue';
import { SourcerevenueService } from 'src/app/demo/service/sourcerevenue.service';

@Component({
  selector: 'app-source-revenu',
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
  templateUrl: './source-revenu.component.html',
  styleUrl: './source-revenu.component.scss'
})
export class SourceRevenuComponent {

    sourcerevenue:Sourcerevenue={};
    openDialog:boolean=false;
    submitted: boolean = false;
    sourcerevenues:Sourcerevenue[]=[];
    deleteSourceDialog: boolean = false;
  
    constructor(
      private messageService: MessageService,
      private confirmationService: ConfirmationService,
      
      public sourcerevenueService:SourcerevenueService,
    ) { }
  
      ngOnInit() {
        this.getsourcerevenue();
     }
  
  
  
     getsourcerevenue(){
      this.sourcerevenueService.getAllSourcerevenue().subscribe({
          next:(result)=>{
              console.log(result)
              this.sourcerevenues=result.data;
          },
          complete:()=>{},
          error:(error)=>{}
        })
  }
  
     showDialog() {
      this.sourcerevenue = {};
      this.submitted = false;
      this.openDialog = true;
    }
    
    
     hideDialog() {
      this.openDialog = false;
      this.submitted = false;
    }
    
    
    create(){
      console.log("user",this.sourcerevenue);
        if(this.sourcerevenue.id){
          this.sourcerevenueService.editSourcerevenue(this.sourcerevenue).subscribe({
            next:(result)=>{
                console.log(result);
                this.openDialog=false;
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
                this.getsourcerevenue();
            },
            complete:()=>{},
            error:(error)=>{
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
      
            }
          })
        }
        else{
          this.sourcerevenue.etat = false;
          this.sourcerevenueService.createSourcerevenue(this.sourcerevenue).subscribe({
            next:(result)=>{
                console.log(result);
                this.openDialog=false;
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
                this.getsourcerevenue();
            },
            complete:()=>{},
            error:(error)=>{
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
      
            }
          })
        }
      
      }
    
    
      editsourcerevenue(sourcerevenue: Sourcerevenue) {
        this.sourcerevenue = sourcerevenue
        this.openDialog = true;
      }
  
    onGlobalFilter(table: Table, event: Event) {
      table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
  }
  
  
  deletesourcerevenue(sourcerevenu: Sourcerevenue) {
    this.deleteSourceDialog = true;
    this.sourcerevenue = { ...sourcerevenu };
  
  }
  
  confirmDelete() {
  this.deleteSourceDialog = false;
    
      this.sourcerevenueService.deleteSourcerevenue(Number(this.sourcerevenue.id)).subscribe({
        next:(result)=>{
          this.getsourcerevenue();
          this.messageService.add({severity:'success', summary:'Successful', detail:'Source de revenu supprimée'});
        },
        complete:()=>{},
        error:(error)=>{}
      })
  

    }
}
