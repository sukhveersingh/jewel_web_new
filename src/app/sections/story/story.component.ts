import { Component, ElementRef, ViewChild } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'app-story',
  templateUrl: './story.component.html',
  styleUrls: ['./story.component.css']
})
export class StoryComponent {

   @ViewChild('image') image!: ElementRef;
  @ViewChild('text') text!: ElementRef;

  ngAfterViewInit() {

    // Image parallax effect
    gsap.to(this.image.nativeElement, {
      y: 0,
      scrollTrigger: {
        trigger: this.image.nativeElement,
        start: 'top 80%',
        end: 'top 30%',
        scrub: true
      }
    });

    // Text fade + slide
    gsap.to(this.text.nativeElement, {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: this.text.nativeElement,
        start: 'top 85%'
      }
    });
  }
  
}
