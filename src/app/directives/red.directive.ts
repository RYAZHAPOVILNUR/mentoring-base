import { Directive, HostBinding, HostListener } from "@angular/core";

@Directive({
    selector: '[red]',
    standalone: true,
})

export class RedDirective {
    color = ''

    @HostBinding('style.backgroundColor')
    get backgroundColor() {
        return this.color;
    }

    @HostListener('mouseenter')
    enter() {
        this.color = '#F0BA4E';
    }

    @HostListener('mouseleave')
    leave() {
        this.color = '#4b565e';
    }

}