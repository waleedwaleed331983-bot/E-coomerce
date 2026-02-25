import { TranslatePipe } from '@ngx-translate/core';
import { Category } from '../../models/Iproduct';
import { CategoryService } from './../../../features/services/category/category.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-categoryslider',
  imports: [CarouselModule , TranslatePipe],
  templateUrl: './categoryslider.component.html',
  styleUrl: './categoryslider.component.scss',
})
export class CategorysliderComponent implements OnInit {

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    rtl: true,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 7
      }
    },
    nav: false
  }

  categoryService: CategoryService = inject(CategoryService)
  categoryList: WritableSignal<Category[]> = signal<Category[]>([])
  ngOnInit(): void {
    this.getCategories()
  }
  getCategories() {
    this.categoryService.getAllCategories().subscribe(res => {
      this.categoryList.set(res.data)
      // console.log(this.categoryList());
    })
  }

}
