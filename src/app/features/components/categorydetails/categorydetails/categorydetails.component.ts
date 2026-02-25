import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoriesService } from '../../../services/categories/categories.service';
import { CategoryData } from '../../../../shared/models/ICategory/icategory';

@Component({
  selector: 'app-categorydetails',
  imports: [],
  templateUrl: './categorydetails.component.html',
  styleUrl: './categorydetails.component.scss',
})
export class CategorydetailsComponent {
  activatedRoute: ActivatedRoute = inject(ActivatedRoute)
  categories: CategoriesService = inject(CategoriesService)
  list: WritableSignal<CategoryData> = signal<CategoryData>({} as CategoryData)

  ngOnInit(): void {

    this.activatedRoute.params.subscribe(data => {
      this.getSpecificCategory(data['id'])
    })

  }

  getSpecificCategory(id: string) {
    this.categories.getSpecificCategory(id).subscribe(res => {
      this.list.set(res.data)
      console.log(this.list());
      
    })
  }
}
