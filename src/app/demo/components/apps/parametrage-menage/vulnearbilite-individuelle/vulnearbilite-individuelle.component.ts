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
import { Vulnerabilite } from 'src/app/demo/api/vulnerabilite';
import { VulnerabiliteService } from 'src/app/demo/service/vulnerabilite.service';
import { VulnearbilteindividuelleService } from 'src/app/demo/service/vulnearbilteindividuelle.service';
@Component({
  selector: 'app-vulnearbilite-individuelle',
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
  templateUrl: './vulnearbilite-individuelle.component.html',
  styleUrl: './vulnearbilite-individuelle.component.scss'
})
export class VulnearbiliteIndividuelleComponent {



  vulnerabilites!:Vulnerabilite[];
              vulnerabilite!:Vulnerabilite;
              openDialog:boolean=false;
              submitted: boolean = false;
              deleteProductDialog: boolean = false;
              detailsDialog:boolean=false;
      
        constructor(
                  private messageService: MessageService,
                  private confirmationService: ConfirmationService,
                  public vulnerabiliteService:VulnearbilteindividuelleService) { }
    
                  ngOnInit() {
                    this.getVulnerabiliteAll();
                 }

                 hideDialog() {
                  this.openDialog = false;
                  this.submitted = false;
                }
    
                showDialog() {
                  this.vulnerabilite = {};
                  this.submitted = false;
                  this.openDialog = true;
                }
  
                getVulnerabiliteAll(){
                  this.vulnerabiliteService.getAllVulnerabilites().subscribe(
                    {
                      next:(result)=>{
                        console.log(result);
                        this.vulnerabilites=result.data;
                        console.log(this.vulnerabilite)
                      },
                      complete:()=>{},
                      error:(error)=>{
                        console.log(error)
                      }
                    }
                  )
                 }
                       create(){
                             console.log("user",this.vulnerabilite);
                               if(this.vulnerabilite.id){
                                 this.vulnerabiliteService.editVulnerabilite(this.vulnerabilite).subscribe({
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
                                 this.vulnerabilite.etat = false;
                                 this.vulnerabiliteService.createVulnerabilite(this.vulnerabilite).subscribe({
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
                 
               
                             editVulnerabilites(vulnerabilite: Vulnerabilite) {
                                   this.vulnerabilite = vulnerabilite
                                   this.openDialog = true;
                                 }
                 
                   onGlobalFilter(table: Table, event: Event) {
                     table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
                   }
               
                   openNew(){
                     this.openDialog=true;
                   }

                   deleteVulnerabilite(vulnerabilite:Vulnerabilite){
                      this.vulnerabilite=vulnerabilite;
                      this.deleteProductDialog = true;
                   
                     }
                   
                     confirmDelete() {
                      this.deleteProductDialog = false;
                      this.vulnerabiliteService.deleteVulnerabilite(this.vulnerabilite.id || 0).subscribe({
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
