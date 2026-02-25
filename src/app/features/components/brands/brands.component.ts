import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { BrandspageService } from '../../services/brandspage/brandspage.service';
import { BrandsData } from '../../../shared/models/Brands/brands-page';
import { sign } from 'crypto';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-brands',
  imports: [RouterLink , TranslatePipe],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss',
})
export class BrandsComponent implements OnInit {
  list: WritableSignal<BrandsData[]> = signal<BrandsData[]>([])
  brandspageService: BrandspageService = inject(BrandspageService);

  ngOnInit(): void {
    this.getAllBrands()
  }

  getAllBrands(){
    this.brandspageService.getAllBrands().subscribe({
      next: res => {
        this.list.set(res.data)
        console.log(this.list());
        
      }
    })
  }
}
