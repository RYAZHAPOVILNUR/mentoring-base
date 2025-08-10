import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'currentDate',
	standalone: true,
	pure: true,
})
export class CurrentDatePipe implements PipeTransform {

	private datePipe = new DatePipe('ru-RU');

	transform(value?: Date | string | number, format: string = 'mediumDate', timezone?: string): string | null {
		const dateValue = value ? new Date(value) : new Date();
		return this.datePipe.transform(dateValue, format, timezone);
	}
}
