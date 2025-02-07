import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'removeDashes',
	standalone: true
})

export class RemoveDashesPipe implements PipeTransform {
	transform(phone: string | undefined): string {
		if (!phone) return '';
		return phone.replace(/[-()x\s.]/g, '');
	}
}
