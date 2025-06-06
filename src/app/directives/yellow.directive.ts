import {Directive, ElementRef, HostBinding, HostListener, inject} from "@angular/core";

@Directive({
  selector: '[yellow]',
  standalone: true,
})
export class YellowDirective {
  color = ''
  textColor = 'white'

  @HostBinding('style.backgroundColor')
  get backgroundColor() {
    return this.color
  }

  @HostBinding('style.color')
  get textColorGetter() {
    return this.textColor
  }

  @HostListener('mouseenter')
  enter() {
    this.color = 'yellow'
    this.textColor = 'black'
    console.log('red')
  }

  @HostListener('mouseleave')
  leave() {
    this.color = '';
    this.textColor = 'white'
    console.log('white')
  }
}
