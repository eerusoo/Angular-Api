import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ProductFilter } from '../../models/product.model';

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter.component.html'
})
export class ProductFilterComponent {
  model: ProductFilter = {
    name: '',
    category: '',
    maxPrice: null,
    active: ''
  };

  constructor(private readonly productService: ProductService) {}

  apply(): void {
    // clonar para evitar referencias raras
    this.productService.setFilter({ ...this.model });
  }

  clear(): void {
    this.model = { name: '', category: '', maxPrice: null, active: '' };
    this.apply();
  }
}
