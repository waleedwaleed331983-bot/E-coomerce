import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Category } from '../../../shared/models/Iproduct';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoryService } from '../../services/category/category.service';
import { CategoriesService } from '../../services/categories/categories.service';
import { CategoryData } from '../../../shared/models/ICategory/icategory';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-categories',
  imports: [CarouselModule , RouterLink , TranslatePipe],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent implements OnInit {
  list: WritableSignal<CategoryData[]> = signal<CategoryData[]>([])
  activatedRoute: ActivatedRoute = inject(ActivatedRoute)
  categories: CategoriesService = inject(CategoriesService);

  ngOnInit(): void {
    this.getAllCategories()
  }

  getAllCategories(){
    this.categories.getAllCategories().subscribe({
      next: res => {
        this.list.set(res.data)
        console.log(this.list());
        
      }
    })
  }


}

