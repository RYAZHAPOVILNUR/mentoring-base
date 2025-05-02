import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'customUpperCasePipe',
    standalone: true,
    pure: true,
})

export class CustomUpperCasePipe implements PipeTransform {
    transform(text: string): string {
        return text.toUpperCase();
    }

}
