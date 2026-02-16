import { Directive, HostBinding, HostListener, OnInit } from '@angular/core';

@Directive({
	selector:
		'[Lavender], [PeachPuff], [Thistle], [Lime], [MediumTurquoise], [Gold], [Yellow], [DeepSkyBlue], [LightGreen]',
	standalone: true
})
export class ColorDirective {
	colorUserCard = 'LightGreen';
	textTransform = 'lowercase';

	@HostBinding('style.backgroundColor')
	get cardBackgroundColor() {
		return this.colorUserCard;
	}

	@HostBinding('style.textTransform')
	get textTransformGetter() {
		return this.textTransform;
	}

	@HostListener('mouseenter')
	enter() {
		this.colorUserCard = 'LightGreen';
		this.textTransform = 'uppercase';
	}

	@HostListener('mouseleave')
	leave() {
		this.colorUserCard = 'SandyBrown';
		this.textTransform = 'lowercase';
	}
}