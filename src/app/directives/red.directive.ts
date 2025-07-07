import { Directive, HostBinding, HostListener } from "@angular/core";

@Directive({ 
    selector: '[red]',
    standalone: true
})

export class RedDirective {

    color = 'white';
    textTransform = 'lowercase'

    @HostBinding('style.textTransform')
    get textTransformGetter() {
        return this.textTransform;
    }

    @HostBinding('style.backgroundColor')
    get backgroundColor() {
        return this.color;
    }

    @HostListener('mouseenter')
    enter() {
        this.color = 'red';
        this.textTransform = 'uppercase'
    };

    @HostListener('mouseleave')
    leave() {
        this.color = 'white';
        this.textTransform = 'lowercase'
    }

}
