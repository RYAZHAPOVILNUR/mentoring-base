import {Pipe, PipeTransform} from "@angular/core";

@Pipe({
  standalone:true,
  name: 'limitSymbols'
})

export class LimitSymbolsPipe implements PipeTransform {
  transform(text: string): string {

    const limit: number = 20;

    return text.length <= limit ? text : text.slice(0, limit) + '...';
  }
}
