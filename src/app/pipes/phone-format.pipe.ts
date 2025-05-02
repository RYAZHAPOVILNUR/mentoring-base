import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'phoneFormat',
    standalone: true,
})

export class PhoneFormatPipe implements PipeTransform {
    
    transform(value: string): string {
        if (!value) return '';

        return value.replace(/\D/g, '');
    }

}