import { Directive, HostBinding, HostListener, OnInit } from '@angular/core';

@Directive({
	selector:
		'[Lavender], [PeachPuff], [Thistle], [Lime], [MediumTurquoise], [Gold], [Yellow], [DeepSkyBlue], [LightGreen]',
	standalone: true
})
export class ColorDirective implements OnInit {
	// private readonly elementRef = inject(ElementRef);

	ngOnInit() {
		// const nativeElement = this.elementRef.nativeElement;

		// if (nativeElement.hasAttribute('Lavender')) {
		// 	nativeElement.style.setProperty('backgroundColor', 'Lavender', 'important');
		// } else if (nativeElement.hasAttribute('PeachPuff')) {
		// 	nativeElement.style.backgroundColor = 'PeachPuff';
		// } else if (nativeElement.hasAttribute('Thistle')) {
		// 	nativeElement.style.backgroundColor = 'Thistle';
		// } else if (nativeElement.hasAttribute('Lime')) {
		// 	nativeElement.style.backgroundColor = 'Lime';
		// } else if (nativeElement.hasAttribute('MediumTurquoise')) {
		// 	nativeElement.style.backgroundColor = 'MediumTurquoise';
		// } else if (nativeElement.hasAttribute('Gold')) {
		// 	nativeElement.style.backgroundColor = 'Gold';
		// } else if (nativeElement.hasAttribute('Yellow')) {
		// 	nativeElement.style.backgroundColor = 'Yellow';
		// } else if (nativeElement.hasAttribute('DeepSkyBlue')) {
		// 	nativeElement.style.backgroundColor = 'DeepSkyBlue';
		// } else {
		// 	nativeElement.style.backgroundColor = 'LightGreen';
		// }
	}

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