import {Component, Input} from "@angular/core";

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  standalone: true,
  styleUrls: ['./user-card.component.scss']
})

export class UserCardComponent {
  @Input()
  user:any
}
