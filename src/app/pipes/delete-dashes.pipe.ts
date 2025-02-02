import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'deleteDashes',
  standalone: true,
})
export class DeleteDashesPipe implements PipeTransform {
  transform(number: string): string {
    return number.replaceAll('-', '');
  }
}
