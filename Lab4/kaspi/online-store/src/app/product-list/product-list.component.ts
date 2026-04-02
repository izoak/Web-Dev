import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Product } from '../product.model';



@Component({

  selector: 'app-product-list',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './product-list.component.html',

  styleUrls: ['./product-list.component.css']

})

export class ProductListComponent {

  products: Product[] = [

    {

      id: 1,

      name: 'Смартфон Apple iPhone 13 128Gb черный',

      description: 'Стильный дизайн, мощный процессор A15 Bionic и отличная двойная камера.',

      price: 284340,

      rating: 5.0,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/h32/h70/84378448199710.jpg',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/apple-iphone-13-128gb-chernyi-102298404/'

    },

    {

      id: 2,

      name: 'Наушники Apple AirPods Pro 2nd Gen with MagSafe Case (USB‑C)',

      description: 'Активное шумоподавление, адаптивный эквалайзер и пространственное аудио.',

      price: 104190,

      rating: 4.9,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/ha3/h07/84108189630494.jpg?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/apple-airpods-pro-2nd-generation-with-wireless-magsafe-charging-case-usb-c-belyi-113677582/'

    },

    {

      id: 3,

      name: 'Ноутбук Lenovo IdeaPad 3 15IAU7 82RK00EWRK',

      description: 'Процессор Intel Core i5, 8 ГБ ОЗУ и 512 ГБ SSD – отличный выбор для офиса.',

      price: 228990,

      rating: 4.5,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/h75/h14/65051456962590.jpg?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/lenovo-ideapad-3-15-6-8-gb-ssd-512-gb-win-11-15iau7-82rk00ewrk-107333284/'

    },

    {

      id: 4,

      name: 'Телевизор Samsung UE43T5300AUXCE',

      description: 'Full HD телевизор с поддержкой Smart TV и технологией PurColor.',

      price: 179590,

      rating: 4.7,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/h73/h71/63756097781790.jpg?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/samsung-ue43n5300auxce-109-sm-chernyi-1801690/?c=750000000'

    },

    {

      id: 5,

      name: 'Планшет Samsung Galaxy Tab A9+ 5G 11 дюйм 8 ГБ/128 ГБ',

      description: 'Большой экран 90 Гц, четыре динамика и поддержка многозадачности.',

      price: 179997,

      rating: 4.6,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/h0b/hc4/84390016516126.jpg?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/samsung-galaxy-tab-a9-5g-11-djuim-8-gb-128-gb-serebristyi-114175605/?c=750000000'

    },

    {

      id: 6,

      name: 'Смарт-браслет Xiaomi Smart Band 8',

      description: 'Более 150 спортивных режимов, до 16 дней автономной работы.',

      price: 34472,

      rating: 4.3,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/pb1/p1a/67601475.bin?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/xiaomi-smart-band-8-pro-chernyi-117183011/?c=750000000'

    },

    {

      id: 7,

      name: 'Игровая приставка Sony PlayStation 5 Slim',

      description: 'Обновленная тонкая версия с дисководом и накопителем 1 ТБ.',

      price: 300290,

      rating: 4.8,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/hf1/h03/84526695677982.jpg?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/sony-playstation-5-slim-114696098/?c=750000000'

    },

    {

      id: 8,

      name: 'Фотоаппарат Canon EOS 250D Kit 18-55mm III',

      description: 'Самая легкая в мире зеркальная камера с поворотным экраном и 4K.',

      price: 320000,

      rating: 4.4,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/h30/h21/63792039526430.jpg',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/canon-eos-250d-kit-ef-s-18-55mm-f-3-5-5-6-iii-chernyi-100086398/'

    },

    {

      id: 9,

      name: 'Умные часы Apple Watch SE 2nd Gen 40mm',

      description: 'Все основные функции Apple Watch по более доступной цене.',

      price: 118238,

      rating: 4.9,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/p00/p18/7079036.png?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/apple-watch-se-gps-gen-2-2024-s-m-40-mm-chernyi-chernyi-129672957/?c=750000000'

    },

    {

      id: 10,

      name: 'Дрон DJI Mini 4 Pro Fly More Combo Plus (DJI RC 2) белый',

      description: 'Профессиональная съемка в компактном корпусе весом менее 249 грамм.',

      price: 567710,

      rating: 4.5,

      image: 'https://resources.cdn-kaspi.kz/img/m/p/pa3/p27/45159878.jpg?format=gallery-medium',

      images: ['url1', 'url2', 'url3'],

      link: 'https://kaspi.kz/shop/p/dji-mini-4-pro-fly-more-combo-plus-dji-rc-2-belyi-113489909/?c=750000000'

    }

  ];



  trackById(index: number, product: Product): number {

    return product.id;

  }



  shareToWhatsApp(product: Product) {

    const text = `Check out this product: ${product.link}`;

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');

  }



  shareToTelegram(product: Product) {

    const url = `https://t.me/share/url?url=${encodeURIComponent(product.link)}&text=${encodeURIComponent(product.name)}`;

    window.open(url, '_blank');

  }

}