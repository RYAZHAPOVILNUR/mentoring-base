import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'customCutText',
    standalone:true,
    pure: true
})

export class CustomCutTextPipe implements PipeTransform {
    transform(text: string, maxLength: number = 20) {
        if (text.length > maxLength) 
            return `${text.substring(0, maxLength)}...`;
        else return text;
    }

}
