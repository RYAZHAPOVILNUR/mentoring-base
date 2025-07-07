import { Directive, HostBinding, HostListener } from "@angular/core";

@Directive({
    selector: '[yellowcart]',
    standalone: true
})

export class YellowCartDirective {

    backgroundcolor = 'transparent';

    @HostBinding('style.backgroundColor')
    get backgroundColor() {
        return this.backgroundcolor
    };

    @HostListener('mouseenter')
    enter() {
        this.backgroundcolor = 'yellow'
    };

    @HostListener('mouseleave')
    leave() {
        this.backgroundcolor = 'transparent'
    };

}
