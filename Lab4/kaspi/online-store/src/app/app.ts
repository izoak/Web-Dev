import { Component } from '@angular/core';
// Импортируем твой список товаров
import { ProductListComponent } from './product-list/product-list.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // Добавляем ProductListComponent сюда, чтобы тег в HTML заработал
  imports: [ProductListComponent], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}