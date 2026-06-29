import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  @ViewChildren('cards') cards!: QueryList<ElementRef>;

  products = [
    {
      name: 'Gold Ring',
      price: '$120',
      img1: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338',
      img2: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e'
    },
    {
      name: 'Silver Necklace',
      price: '$180',
      img1: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f',
      img2: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3'
    },
    {
      name: 'Bracelet',
      price: '$90',
      img1: 'https://images.unsplash.com/photo-1588444650733-dc3b1b7a0f36',
      img2: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638'
    },
    {
      name: 'Diamond Ring',
      price: '$250',
      img1: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e',
      img2: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338'
    }
  ];

  ngAfterViewInit() {
    gsap.from(this.cards.map(c => c.nativeElement), {
      opacity: 0,
      y: 60,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }
}
