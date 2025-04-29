import { Directive, ElementRef, HostBinding, HostListener, Renderer2 } from "@angular/core";

@Directive({ 
    selector: '[red]',
    standalone: true,
})

export class RedDirective {

    // color = 'red';

    // textTransform = 'lowercase';

    // @HostBinding('style.backgroundColor')
    // get backgroundColor() {
    //     return this.color;
    // }

    // @HostBinding('style.textTransform')
    // get textTransformGetter() {
    //     return this.textTransform;
    // }

    // @HostListener('mouseenter')
    // enter() {
    //     this.color = 'red';
    //     this.textTransform = 'uppercase';
    //     console.log('red');
    // }

    // @HostListener('mouseleave')
    // leave() {
    //     this.color = 'white';
    //     this.textTransform = 'lowercase';
    //     console.log('white');
    // }

    // color = 'yellow';
 
    constructor(private el: ElementRef, private renderer: Renderer2) { }

    @HostListener('mouseenter')
        onMouseEnter() {
        this.renderer.setStyle(this.el.nativeElement, 'fill', 'yellow');
        this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 4px 12px rgba(0, 0, 0, 0.2)');
        this.renderer.setStyle(this.el.nativeElement, 'transition', 'box-shadow 0.3s ease-in-out');
    }

    @HostListener('mouseleave')
        onMouseLeave() {
        this.renderer.removeStyle(this.el.nativeElement, 'fill');
        this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
    }

}