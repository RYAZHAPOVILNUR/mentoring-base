import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appShadowHover]',
  standalone: true,
})
export class ShadowHoverDirective {
  private shadow = '';

  @HostBinding('style.boxShadow') get getBackgroundColor() {
    return this.shadow;
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.shadow = '4px 4px 8px 0px rgba(34, 60, 80, 0.2)';
  }

  @HostListener('mouseleave') onMouseleave() {
    this.shadow = '';
  }
}
