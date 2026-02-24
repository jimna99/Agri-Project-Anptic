import { Component, ElementRef, ViewChild } from '@angular/core';
import { LayoutService } from './service/app.layout.service';
import { trigger, transition, style, animate } from '@angular/animations';
import { UserService } from '../demo/service/user.service';
import { User } from '../demo/api/user';
import { Utilisateur } from '../demo/api/utilisateur';
import { AuthService } from '../demo/service/auth.service';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
    animations: [
        trigger('menu', [
            transition('void => inline', [
                style({ height: 0 }),
                animate(
                    '400ms cubic-bezier(0.86, 0, 0.07, 1)',
                    style({ opacity: 1, height: '*' })
                ),
            ]),
            transition('inline => void', [
                animate(
                    '400ms cubic-bezier(0.86, 0, 0.07, 1)',
                    style({ opacity: 0, height: '0' })
                ),
            ]),
            transition('void => overlay', [
                style({ opacity: 0, transform: 'scaleY(0.8)' }),
                animate('.12s cubic-bezier(0, 0, 0.2, 1)'),
            ]),
            transition('overlay => void', [
                animate('.1s linear', style({ opacity: 0 })),
            ]),
        ]),
    ],
    styles: [`
.layout-topbar-logo img {
  width: 50px;  /* Taille réduite */
  height: 50px;  /* Taille réduite */
  border-radius: 50%;  /* Rend l'image ronde */
  object-fit: contain;  /* Garde l'image entière sans déformation */
}
      `]
})
export class AppTopbarComponent {
    user!:Utilisateur;

    @ViewChild('menuButton') menuButton!: ElementRef;

    @ViewChild('mobileMenuButton') mobileMenuButton!: ElementRef;
    
    constructor(public layoutService: LayoutService,
                public el: ElementRef,
                public userService:UserService,
                public authService:AuthService
        ) {}

    activeItem!: number;
    ngOnInit(): void {
        const userData = localStorage.getItem('user');
        if (userData) {
          this.user = JSON.parse(userData);
          console.log(this.user)
        }
      }
    get mobileTopbarActive(): boolean {
        return this.layoutService.state.topbarMenuActive;
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }


    searchUser(){

    }

    onMobileTopbarMenuButtonClick() {
        this.layoutService.onTopbarMenuToggle();
    }


    toggleMenu() {
        this.layoutService.onMenuProfileToggle();
    }

    get isHorizontal() {
        return (
            this.layoutService.isHorizontal() && this.layoutService.isDesktop()
        );
    }

    get menuProfileActive(): boolean {
        return this.layoutService.state.menuProfileActive;
    }

    get menuProfilePosition(): string {
        return this.layoutService.config().menuProfilePosition;
    }

    get isTooltipDisabled(): boolean {
        return !this.layoutService.isSlim();
    }

    logOut(){
        console.log("se deconnecter")
        this.authService.logOut()
    }

}
