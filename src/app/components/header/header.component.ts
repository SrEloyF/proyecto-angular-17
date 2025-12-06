import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ RouterLink, RouterLinkActive, AsyncPipe, CommonModule ],
  templateUrl: './header.component.html',
  styles: ``
})
export class HeaderComponent {
  constructor(public authService: AuthService){}
}
