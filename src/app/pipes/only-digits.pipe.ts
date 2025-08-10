import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'onlyDigits',
	standalone: true
})
export class OnlyDigitsPipe implements PipeTransform {

	transform(value: string): string {
		if (!value) return '';
		return value.replace(/[-()]/g, '');
	}
}
