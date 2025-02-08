import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[hoverShadow]',
  standalone: true
})

export class HoverShadowDirective {
  @Input() shadow: string = '0px 4px 10px rgba(0, 0, 0, 0.3)'; // Значение тени по умолчанию
  private defaultShadow: string = '';

  @HostBinding('style.boxShadow') boxShadow: string = '';

  @HostListener('mouseenter')
  enter() {
    this.boxShadow = this.shadow;
  }

  @HostListener('mouseleave')
  leave() {
    this.boxShadow = this.defaultShadow;
  }
}
