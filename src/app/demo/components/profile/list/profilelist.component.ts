import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Table } from 'primeng/table';
import { Customer } from 'src/app/demo/api/customer';
import { CustomerService } from 'src/app/demo/service/customer.service';
import { UserService } from 'src/app/demo/service/user.service';

@Component({
    templateUrl: './profilelist.component.html'
})
export class ProfileListComponent implements OnInit {

    customers: Customer[] = [];
    users:any[]=[];

    constructor(private customerService: CustomerService, private router: Router, private userService: UserService) { }

    ngOnInit() {
        this.customerService.getCustomersLarge().then(customers => this.customers = customers);
        this.getUsers();
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains')
    }

    navigateToCreateUser(){
        this.router.navigate(['profile/create'])
    }

    getUsers(){
        this.userService.getAllUsers().subscribe({
            next:(result)=>{
                console.log(result)
                //this.users=result;
            },
            complete:()=>{},
            error:(error)=>{}
          })
    }

}