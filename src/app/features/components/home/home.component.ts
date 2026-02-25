import { ProductcardComponent } from './../../../shared/components/productcard/productcard.component';
import { Component, inject, Injector, OnInit, signal, WritableSignal } from '@angular/core';
import { HomesliderComponent } from './homeslider/homeslider.component';
import { CategorysliderComponent } from '../../../shared/components/categoryslider/categoryslider.component';
import { Product } from '../../../shared/models/Iproduct';
import { ProductService } from '../../services/product/product.service';
import { FormsModule } from '@angular/forms';
import { SearchproductPipe } from '../../../shared/searchproduct/searchproduct-pipe';
import { TranslatePipe } from '@ngx-translate/core';
import { AllorderComponent } from '../allorders/allorder/allorder.component';
import { sign } from 'crypto';
import { WishlistService } from '../../services/wishlist/wishlist.service';
import { CheckplateformService } from '../../../shared/services/checkplateform/checkplateform.service';

@Component({
  selector: 'app-home',
  imports: [HomesliderComponent, CategorysliderComponent, ProductcardComponent, TranslatePipe, FormsModule, SearchproductPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  productList: WritableSignal<Product[]> = signal<Product[]>([]);
  productService: ProductService = inject(ProductService);
  wishId = signal<Set<string>>(new Set());
  wishList: WishlistService = inject(WishlistService);
  check: CheckplateformService = inject(CheckplateformService)
  ngOnInit(): void {
    this.getAllProducts();
    
  }

 

  getAllProducts() {
    this.productService.getAllProducts().subscribe((res) => {
      this.productList.set(res.data);
      // console.log(this.productList()); 
    })
  }
  searchInput: string = '';
}
