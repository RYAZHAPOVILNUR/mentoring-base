import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MaterialModule } from '../Material.module';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [MaterialModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthComponent {}
