import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'sliceText',
	standalone: true,
})

export class SliceTextPipe implements PipeTransform {
	transform(text: string, limit: number = 20): string {
		if (!text) return '';
		return text.length > limit ? text.substring(0, limit) + '...' : text;
	}
}
