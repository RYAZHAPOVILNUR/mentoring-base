import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sliceText',
  standalone: true,
})
export class SliceTextPipe implements PipeTransform {
  transform(text: string): string {
    return text.length > 20 ? text.slice(0, 20).trim() + '...' : text;
  }
}
