import { Routes, Router } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PostsComponent } from './pages/posts/posts.component';
import { UserComponent } from './pages/user/user.component';
import { inject } from '@angular/core';
import { AuthService } from './services/auth/auth.service';
import { LoginComponent } from './pages/login/login.component';

const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router); // De dónde se debe llamar Router?
  const state = authService.getCurrentAuthState();
  if (state.isAuthenticated && !authService.isTokenExpired(state.token || '')) {
    return true;
  }
  router.navigate(['/login']);
  return false;
};

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'posts', component: PostsComponent, canActivate: [authGuard] },
	{ path: 'user/:id', component: UserComponent, canActivate: [authGuard],title: 'Usuario'}
];
