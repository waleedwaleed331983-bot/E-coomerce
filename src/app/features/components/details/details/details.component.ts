import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductpageService } from '../../../services/productpage/productpage.service';
import { ProductData } from '../../../../shared/models/Iproductpage/iproductpage';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss',
})
export class DetailsComponent implements OnInit {
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  productpageService: ProductpageService = inject(ProductpageService)
  list: WritableSignal<ProductData> = signal<ProductData>({} as ProductData)
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(data => {
      console.log(data['id']);
      this.getSpesificProduct(data['id'])
    })
  }

  getSpesificProduct(id: string) {
    this.productpageService.getSpecificProduct(id).subscribe({
      next: res => {
        this.list.set(res.data)
        console.log(this.list());
      }
    })
  }

}
