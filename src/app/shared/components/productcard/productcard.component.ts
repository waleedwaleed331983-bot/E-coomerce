import { CheckplateformService } from './../../services/checkplateform/checkplateform.service';
import { Component, ElementRef, inject, Input, input, OnInit, signal, ViewChild, WritableSignal } from '@angular/core';
import { Product } from '../../models/Iproduct';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../features/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../features/services/wishlist/wishlist.service';
import { TranslatePipe } from '@ngx-translate/core';
import { ProductService } from '../../../features/services/product/product.service';
import { pid } from 'node:process';


@Component({
  selector: 'app-productcard',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './productcard.component.html',
  styleUrl: './productcard.component.scss',
})
export class ProductcardComponent implements OnInit {
  productService: ProductService = inject(ProductService)
  checkplateformService: CheckplateformService = inject(CheckplateformService)
  wishList: WishlistService = inject(WishlistService);
  // wishProducts = signal()


  wishListIds = signal<Set<string>>(new Set<string>(''))

  toaster = inject(ToastrService)
  product = input<Product>({} as Product);
  cartService: CartService = inject(CartService);


  addProductToCart(productId: string) {
    this.cartService.addProductToCart(productId).subscribe((res) => {
      console.log(res);
      this.toaster.success(res.message, '', {
        timeOut: 3000,
        progressBar: true,
        positionClass: 'toast-bottom-right',
      })
      this.cartService.NumOfCartItems.next(res.numOfCartItems);

    })

  }
  ngOnInit(): void {
    if (this.checkplateformService.chekIsPlateFormBrowser()) {
      this.wishList.getLoggedUserWishList().subscribe(res => {
       
        const ids = new Set<string>(res.data.map((p: any) => p.id))
        this.wishListIds.set(ids)
        


      })
    }
  }


  toggleWish(pId: string) {
    if (this.isInWishList(pId)) {
      this.removeFromWish(pId)
    }
    else {
      this.addToWish(pId)
    }
  }
  addToWish(id: string) {
    this.wishList.addProductToWishList(id).subscribe(res => {
      this.wishListIds.set(new Set<string>(res.data))
    })
  }

  removeFromWish(id: string) {
    this.wishList.removeProductFromWishList(id).subscribe(res => {
      this.wishListIds.set(new Set<string>(res.data))
    })
  }

  isInWishList(productId: string): boolean {
    return this.wishListIds().has(productId)
  }

}