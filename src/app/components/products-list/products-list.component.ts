import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products-list.component.html'
})
export class ProductsListComponent implements OnInit {
  products$ = this.productService.filteredProducts$;
  loading$ = this.productService.loading$;
  error$ = this.productService.error$;

  trackById(index: number, item: Product): string {
    return item._id;
  }

  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
    this.productService.load();
  }

  onRemove(id: string): void {
    this.productService.removeLocal(id);
    // opcional (no obligatorio): this.productService.persistCurrent();
  }

  reload(): void {
    this.productService.load();
  }
}
