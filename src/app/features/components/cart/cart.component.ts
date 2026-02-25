import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CartService } from '../../services/cart/cart.service';
import { CartData } from '../../../shared/models/ICart';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-cart',
  imports: [TranslatePipe,RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit {
  cartList: WritableSignal<CartData> = signal<CartData>({} as CartData);
  cartService: CartService = inject(CartService);
  ngOnInit(): void {
    this.getLoggedUserCart()
  }
  getLoggedUserCart() {
    this.cartService.getLoggedUserCart().subscribe(res => {
      this.cartList.set(res.data);
      console.log(this.cartList());
    })

  }
  updateProductCartCount(productId: string, count: number) {
    this.cartService.updateProductCartCount(productId, count.toString()).subscribe(res => {
      this.cartList.set(res.data);
      console.log(res);
      this.cartService.NumOfCartItems.next(res.numOfCartItems);

    })
  }
  removeSpecificProductFromCart(productId: string) {
    this.cartService.removeSpecificProductFromCart(productId).subscribe(res => {
      this.cartList.set(res.data);
      this.cartService.NumOfCartItems.next(res.numOfCartItems);
    })
  }
  clearUserCart() {
    this.cartService.clearUserCart().subscribe(res => {
      this.getLoggedUserCart()
      this.cartService.NumOfCartItems.next(0);
    })
  }
}
