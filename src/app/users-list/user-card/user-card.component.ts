import {Component, EventEmitter, Input, Output} from "@angular/core";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";

@Component({
  imports:[MatSlideToggleModule],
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
