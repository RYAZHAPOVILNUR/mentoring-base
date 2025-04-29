import {Component, EventEmitter, Input, Output} from "@angular/core";

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  standalone: true,
  styleUrls: ['./user-card.component.scss']
})

export class UserCardComponent {
  @Input()
  user:any

  @Output()
  deleteUser = new EventEmitter()

  onDeleteUser(id: number) {
    this.deleteUser.emit(id)
  }
}
