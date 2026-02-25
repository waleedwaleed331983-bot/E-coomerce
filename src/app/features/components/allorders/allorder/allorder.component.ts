import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { OrderService } from '../../../services/order/order.service';
import { CartService } from '../../../services/cart/cart.service';
import { AuthService } from '../../../../core/services/auth/auth.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CheckplateformService } from '../../../../shared/services/checkplateform/checkplateform.service';
import { TranslateParser, TranslatePipe } from '@ngx-translate/core';


@Component({
  selector: 'app-allorder',
  imports: [RouterLink , TranslatePipe],
  templateUrl: './allorder.component.html',
  styleUrl: './allorder.component.scss',
})
export class AllorderComponent implements OnInit {

  response: WritableSignal<any> = signal<any>([])
  authService: AuthService = inject(AuthService);
  check: CheckplateformService = inject(CheckplateformService)
  orderService: OrderService = inject(OrderService);
  cartService: CartService = inject(CartService)
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  cartItems: WritableSignal<any> = signal<any>([])
  ngOnInit(): void {

    if (this.check.chekIsPlateFormBrowser()) {
      this.activatedRoute.params.subscribe({
        next: data => {
          if (data['id']) {
            this.getUserOrders(data['id'])
          } else {
            this.getUserOrders(this.authService.decodeUserData())
          }
        }
      })
    }
  }


  getUserOrders(id: string) {
    this.orderService.getUserOrders(id).subscribe(res => {
      console.log(res);
      this.response.set(res)

    })
  }





}
