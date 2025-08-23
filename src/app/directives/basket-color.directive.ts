import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
	selector: '[yellow]',
	standalone: true
})
export class BasketColorDirective {
	basketColor = '#f0ba4e';
	textColor = 'black';

	@HostBinding('style.backgroundColor')
	get basketColoGetter() {
		return this.basketColor;
	}

	@HostBinding('style.color')
	get textColorGetter() {
		return this.textColor;
	}

	@HostListener('mouseenter')
	enter() {
		this.basketColor = '#f0ba4e';
		this.textColor = 'black';
	}

	@HostListener('mouseleave')
	leave() {
		this.basketColor = '#4b565e';
		this.textColor = 'white';
	}
}
