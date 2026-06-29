import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent {

   @ViewChildren('cards') cards!: QueryList<ElementRef>;

  categories = [
    {
      name: 'Rings',
      img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e'
    },
    {
      name: 'Necklaces',
      img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f'
    },
    {
      name: 'Bracelets',
      img: 'https://images.unsplash.com/photo-1588444650733-dc3b1b7a0f36'
    }
  ];

  ngAfterViewInit() {
    gsap.from(this.cards.map(c => c.nativeElement), {
      opacity: 0,
      y: 80,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }

}
