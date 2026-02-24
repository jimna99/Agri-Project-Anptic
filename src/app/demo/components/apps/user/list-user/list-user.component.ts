import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService, ConfirmationService } from 'primeng/api';

import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressBarModule } from 'primeng/progressbar';
import { RippleModule } from 'primeng/ripple';
import { Table, TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { Customer } from 'src/app/demo/api/customer';
import { User } from 'src/app/demo/api/user';
import { Utilisateur } from 'src/app/demo/api/utilisateur';
import { CustomerService } from 'src/app/demo/service/customer.service';
import { UserService } from 'src/app/demo/service/user.service';


@Component({
  selector: 'app-list-user',
  standalone: true,
  imports: [
    CommonModule,
    RippleModule,
		ButtonModule,
		InputTextModule,
		TableModule,
		ProgressBarModule,
    DividerModule,     
    DialogModule,
    FormsModule,
    ToastModule
    
    
    ],
    providers: [MessageService, ConfirmationService],
  templateUrl: './list-user.component.html',
  styleUrl: './list-user.component.scss'
})
export class ListUserComponent {

  users:Utilisateur[]=[];
  customers: Customer[] = [];
  user:Utilisateur={};
  display: boolean = false;
  productDialog: boolean = false;
  submitted: boolean = false;
  deleteUserDialog: boolean = false;
  displayUser: boolean = false;

  constructor( private userService: UserService, private router: Router, private customerService: CustomerService, 
    private confirmationService: ConfirmationService, private messageService: MessageService,
  ) {}

  ngOnInit() {

    this.customerService.getCustomersLarge().then(customers => this.customers = customers);
       

    this.getUsers();
   


  }

  getUsers(){
    this.userService.getAllUsers().subscribe({
        next:(result)=>{
            console.log(result)
            this.users=result.data;
        },
        complete:()=>{},
        error:(error)=>{}
      })
}



 showDialog() {
  this.user = {};
  this.submitted = false;
  this.display = true;
}


 hideDialog() {
  this.display = false;
  this.submitted = false;
}


create(){
  console.log("user",this.user);
    if(this.user.id){
      this.userService.editUser(this.user).subscribe({
        next:(result)=>{
            console.log(result);
            this.display=false;
            this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Modification réussie', life: 3000 });
            this.getUsers();
        },
        complete:()=>{},
        error:(error)=>{
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la modification', life: 3000 });
  
        }
      })
    }
    else{
      this.user.isActive = true;
      this.userService.createUser(this.user).subscribe({
        next:(result)=>{
            console.log(result);
            this.display=false;
            this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Création réussie', life: 3000 });
            this.getUsers();
        },
        complete:()=>{},
        error:(error)=>{
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'erreur lors de la création', life: 3000 });
  
        }
      })
    }
  
  }


  editUser(user: User) {
    this.user = user
    this.display = true;
  }



  delete(data:User){
    this.confirmationService.confirm({
      message: 'Voulez-vous supprimer ce consulat?',
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.userService.deleteUser(String(data.id)).subscribe({
          next:(result)=>{
            this.getUsers();
            this.messageService.add({severity:'info', summary:'Confirmed', detail:'L\'element a tété archivé avec succès'});
          },
          complete:()=>{},
          error:(error)=>{}
        })

      },
      reject: () => {

      }


    });
  }


  deleteUser(user: User) {
    this.deleteUserDialog = true;
    this.user = { ...user };

}


confirmDelete() {
  this.deleteUserDialog = false;
  
    
      this.userService.deleteUser(String(this.user.id)).subscribe({
        next:(result)=>{
          this.getUsers();
          this.messageService.add({severity:'info', summary:'Confirmed', detail:'L\'element a tété archivé avec succès'});
        },
        complete:()=>{},
        error:(error)=>{}
      })

    
    


 
}


DetailUser(user: User) {

  if (user.id) {
    this.userService.getUserById(user.id).subscribe({
      next: (data) => {
        this.user = data.data;
        console.log(this.user);
        this.displayUser = true;
      },
      error: (err) => {
        console.error("Erreur lors de la récupération de l'utilisateur :", err);
      }
    });
  }

  
  
  
}


Quitter(){
  this.displayUser = false;
  
}

onGlobalFilter(table: Table, event: Event) {
  table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
}

navigateToCreateUser(){
  this.router.navigate(['profile/create'])
}

}
