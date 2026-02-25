import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ProductService } from '../../services/product/product.service';
import { Product } from '../../../shared/models/Iproduct';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart/cart.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-productdetails',
  imports: [TranslatePipe],
  templateUrl: './productdetails.component.html',
  styleUrl: './productdetails.component.scss',
})
export class ProductdetailsComponent {
  constructor(private productService: ProductService, private activatedRoute: ActivatedRoute) { }
  product: WritableSignal<Product> = signal<Product>({} as Product)
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(data => {
      console.log(data['id']);
      this.getSpecificProduct(data['id'])
    })


  }
  getSpecificProduct(id: string) {
    this.productService.getSpecificProduct(id).subscribe(res => {
      this.product.set(res.data)
      console.log(this.product());
    })
  }

  toaster = inject(ToastrService)
  cartService: CartService = inject(CartService);
  addProductToCarrt(productId: string) {
    this.cartService.addProductToCart(productId).subscribe((res) => {
      console.log(res);
      this.toaster.success(res.message, '', {
        timeOut: 3000,
        progressBar: true,
        positionClass: 'toastr-bottom-right'
      })
      this.cartService.NumOfCartItems.next(res.numOfCartItems);
    })
  }
}

