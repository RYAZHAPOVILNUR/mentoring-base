import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'upperCase',
	standalone: true
})
export class UpperCasePipe implements PipeTransform {

	transform(text: string): string {
		return text.toUpperCase();
	}
}
