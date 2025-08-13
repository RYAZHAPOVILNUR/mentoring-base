import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'upperCase',
	standalone: true,
	pure: true,
})
export class UpperCasePipe implements PipeTransform {

	transform(text: string): string {
		return text.toUpperCase();
	}
}
