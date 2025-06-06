import {Pipe, PipeTransform} from "@angular/core";

@Pipe({
  standalone:true,
  name: 'limitSymbols'
})

export class LimitSymbolsPipe implements PipeTransform {
  transform(text: string): string {

    const limit:number = 20;

    if (text.length <= limit) {
      return text
    } else {
      return text.slice(0, limit)+'...';
    }
  }
}
