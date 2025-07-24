import {Pipe, PipeTransform} from "@angular/core";

@Pipe({
  standalone:true,
  name: 'deleteMinus'
})

export class DeleteMinusPipe implements PipeTransform{
  transform(phone: string): string {
   return phone.replaceAll("-",'')
  }
}
