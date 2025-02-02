import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appColorHover]',
  standalone: true,
})
export class ColorHoverDirective {
  private backgroundColor = '';

  @HostBinding('style.backgroundColor') get getBackgroundColor() {
    return this.backgroundColor;
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.backgroundColor = '#f0ba4e';
  }
  
  @HostListener('mouseleave') onMouseleave() {
    this.backgroundColor = '';
  }
}
