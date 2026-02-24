import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Message, ConfirmationService, MessageService } from 'primeng/api';
import { User } from 'src/app/demo/api/user';
import { Utilisateur } from 'src/app/demo/api/utilisateur';
import { AuthService } from 'src/app/demo/service/auth.service';
import { LayoutService } from 'src/app/layout/service/app.layout.service';

@Component({
    templateUrl: './login2.component.html',
    styleUrls: ['./login2.component.css']

})
export class Login2Component {
    rememberMe: boolean = false;
    connexionForm: FormGroup = new FormGroup({});
    loading=false;
    connexionEtat:any;
    mess:Message[] =[];
    mess1:Message[] =[];
    formLogin:FormGroup<any> | undefined;
    submitted:boolean=false;
    utilisateur:Utilisateur | undefined;
    user:Utilisateur | undefined;

    constructor(private layoutService: LayoutService,
        private authentificationService: AuthService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService,
        private formBuilder:FormBuilder,
        private router:Router) {}

    get dark(): boolean {
        return this.layoutService.config().colorScheme !== 'light';
    }

    ngOnInit(): void {
        this.initForm();
      }
    initForm(){
        this.connexionForm=this.formBuilder.group(
          {
            email: this.formBuilder.control('',Validators.required),
            password:this.formBuilder.control('',[Validators.required,Validators.pattern(/[0-9a-zA-Z]{4,}/)])
          },{updateOn:'submit'}
        )
      }


    get f(): { [key: string]: AbstractControl } {
    return this.connexionForm.controls;
    }


onSubmit(){
    this.submitted=true;
    this.loading=true;
    this.utilisateur=this.connexionForm.value as Utilisateur;
    console.log(this.utilisateur)
    this.authentificationService.authenticate(this.utilisateur).subscribe({
      next: response => {
        console.log(response)
        this.loading=false;
        this.authentificationService.saveToken(response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        const userData = localStorage.getItem('user');
        this.messageService.add({severity:'success', summary: 'Success', detail: 'Connexion réussie'});
        this.router.navigate(['/Dashboard']);

        if (userData) {
          this.user = JSON.parse(userData);
          console.log(this.user)
        }    
      
      },
      error: error => {
        console.error('Erreur lors de l\'authentification', error);
        this.loading=false;
        this.messageService.add({severity:'error', summary: 'Error', detail: 'Veuillez verifier vos identifiants'});
  
     //   this.mess1=[{severity:'error', summary:'Echec de connexion', detail:"Vérifiez vos identifiants ou votre connexion. Si le problème persiste veuillez contacter l'administrateur du site."}]
        //this.errorMessage = 'Identifiants invalides, veuillez réessayer.';
      }
    });
    
  
   }
  

}
