import { Component, inject, OnInit } from '@angular/core';
import { OrderService } from '../../../../features/services/order/order.service';
import { ActivatedRoute, ActivationEnd } from '@angular/router';
import { AuthService } from '../../../../core/services/auth/auth.service';

@Component({
  selector: 'app-cartitems',
  imports: [],
  templateUrl: './cartitems.component.html',
  styleUrl: './cartitems.component.scss',
})
export class CartitemsComponent implements OnInit {

  orderService: OrderService = inject(OrderService);
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  authService: AuthService = inject(AuthService)
  ngOnInit(): void {
    this.getUserOrders()
  }

  getUserOrders() {
    this.activatedRoute.params.subscribe({
      next: data => {
        this.orderService.getUserOrders(this.authService.decodeUserData()).subscribe(res => {
          console.log(res);
        })
      }
    })
  }

}
