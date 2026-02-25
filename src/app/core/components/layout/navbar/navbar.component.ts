import { MyTranslateService } from './../../../services/myTranslate/my-translate.service';
import { logInData } from './../../../../shared/models/data';
import { Component, effect, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FlowbiteService } from '../../../services/flowbite/flowbite.service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';
import { CartService } from '../../../../features/services/cart/cart.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive , TranslatePipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  myTranslateService: MyTranslateService = inject(MyTranslateService)
  cartItems: WritableSignal<number> = signal<number>(0)
  isLogIn: boolean = false;
  constructor(private flowbiteService: FlowbiteService , public authService:AuthService , public cartService: CartService) {
    effect(()=>{
      if(authService.userData() != null){
        this.isLogIn = true
      }
      else{
        this.isLogIn = false
      }
    })
  }

  ngOnInit(): void {

    this.cartService.NumOfCartItems.subscribe({
      next: data => {
        this.cartItems.set(data)
      }
    })
   
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
