import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";

@Component({
  selector: 'app-card',
  imports: [Carousel],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {}
