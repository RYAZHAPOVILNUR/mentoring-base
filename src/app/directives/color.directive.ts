import { Directive, HostBinding, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[color]',
  standalone: true
})

export class ColorDirective {
  color = '';
  
  @HostBinding('style.backgroundColor')
  get backgroundColor() {
    return this.color;
  }
  
  @HostListener('mouseenter')
  enter() {
    this.color = 'yellow'
  }
  
  @HostListener('mouseleave')
  leave() {
    this.color = ''
  }
}
