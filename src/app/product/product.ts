import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Card } from "../card/card";
import { Cards } from "../cards/cards";
import { productData } from '../data';

@Component({
  selector: 'app-product',
  imports: [Carousel, Card, Cards],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  data = productData
}
