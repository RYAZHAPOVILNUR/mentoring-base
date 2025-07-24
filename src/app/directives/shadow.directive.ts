import {Directive, HostBinding, HostListener} from "@angular/core";

@Directive({
  selector: '[shadow]',
  standalone: true,
})

export class ShadowDirective{
  @HostBinding('style.boxShadow') boxShadow:string = '';

  @HostListener('mouseenter')
  onMouseEnter() {
    this.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.boxShadow = '';
  }
}
