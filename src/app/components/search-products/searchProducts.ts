import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './searchProducts.html',
  styleUrl: './searchProducts.css'
})
export class SearchProductsComponent {
  private http = inject(HttpClient);
  products: any[] = [];
  keyword: string = '';
  hasSearched: boolean = false;

  search(): void {
    if (!this.keyword.trim()) return;
    this.hasSearched = true;
    this.http.get<any>(`https://dummyjson.com/products/search?q=${this.keyword}`).subscribe({
      next: (res) => {
        this.products = res.products;
      },
      error: (err) => console.error(err)
    });
  }
}
