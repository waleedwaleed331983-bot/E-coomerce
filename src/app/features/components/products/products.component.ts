import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ProductData } from '../../../shared/models/Iproductpage/iproductpage';
import { ProductpageService } from '../../services/productpage/productpage.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-products',
  imports: [RouterLink , TranslatePipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  productPage: ProductpageService = inject(ProductpageService)
  list: WritableSignal<ProductData[]> = signal<ProductData[]>([])

  activatedRoute: ActivatedRoute = inject(ActivatedRoute)
  ngOnInit(): void {
    this.getAllProducts()
  }

  getAllProducts(){
    this.productPage.getAllProducts().subscribe({
      next: res => {
        this.list.set(res.data)
        console.log(this.list());
        
      }
    })
  }

  
}
