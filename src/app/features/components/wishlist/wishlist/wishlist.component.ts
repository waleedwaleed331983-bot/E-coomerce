
import { response } from 'express';
import { WishlistService } from './../../../services/wishlist/wishlist.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { WishData } from '../../../../shared/models/Iwish';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-wishlist',
  imports: [TranslatePipe],
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.scss'],
})
export class WishlistComponent implements OnInit {
  wishList: WritableSignal<WishData[]> = signal<WishData[]>([])
  wishListService: WishlistService = inject(WishlistService);
  ngOnInit(): void {
    this.getLoggedUserWishList();
  }
  getLoggedUserWishList() {
    this.wishListService.getLoggedUserWishList().subscribe(res => {
      this.wishList.set(res.data)
    
    })
  }
  removeProductFromWishList(productId: string) {
    this.wishListService.removeProductFromWishList(productId).subscribe(res => {
      this.getLoggedUserWishList();
    })
  }
  
}
