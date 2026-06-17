import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {
  private http = inject(HttpClient);
  products: any[] = [];

  ngOnInit(): void {
    this.http.get<any>('https://dummyjson.com/products').subscribe({
      next: (res) => {
        this.products = res.products;
      },
      error: (err) => console.error(err)
    });
  }
}
