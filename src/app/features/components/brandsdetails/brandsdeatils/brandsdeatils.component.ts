import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BrandspageService } from '../../../services/brandspage/brandspage.service';
import { BrandsData } from '../../../../shared/models/Brands/brands-page';

@Component({
  selector: 'app-brandsdeatils',
  imports: [],
  templateUrl: './brandsdeatils.component.html',
  styleUrl: './brandsdeatils.component.scss',
})
export class BrandsdeatilsComponent implements OnInit {
  constructor(private activatedRoute: ActivatedRoute, private brandspageService: BrandspageService) { }

  brand: WritableSignal<BrandsData> = signal<BrandsData>({} as BrandsData);

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(data => {
      console.log(data['id']);
      this.getSpecificBrand(data['id'])
    })
  }

  getSpecificBrand(id: string) {
    this.brandspageService.getSpecificBrand(id).subscribe((res => {
      this.brand.set(res.data)
      console.log(this.brand());

    
    }))
  }

}
