import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';

@Component({
	selector: 'app-root',
	standalone: true,
	templateUrl: './app.component.html',
	imports: [RouterOutlet, HeaderComponent, FooterComponent],
	styleUrl: './app.component.scss',
})
export class AppComponent {
	title = 'mentoring-first-project';
}
