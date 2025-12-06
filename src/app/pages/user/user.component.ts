import { Component } from '@angular/core';
import { UsersService } from '../../services/users/users.service';
import { User } from '../../models/user.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { Observable, catchError, startWith, map, of } from 'rxjs';

interface UserState {
  data: User | null;
  loading: boolean;
  error: any | null;
}

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [RouterLink, AsyncPipe, JsonPipe],
  templateUrl: './user.component.html',
  styles: ``
})
export class UserComponent {
  
  id_usuario : number;
  userState$: Observable<UserState>; //Observable que emite el estado completo

  constructor(
    private userService: UsersService,
    private route: ActivatedRoute
  ){
    this.id_usuario = route.snapshot.params['id'];

    this.userState$ = this.userService.getUserById(this.id_usuario).pipe(
      // Mapea el resultado exitoso a UserState
      map(data => ({ data, loading: false, error: null })),
      
      // Maneja errores y retorna un UserState
      catchError(error => {
        console.error('Error al obtener el usuario', error);
        return of({ data: null, loading: false, error });
      }),
      
      // Inicia con estado de carga (al final para que el tipo sea consistente)
      startWith({ data: null, loading: true, error: null })
    );
  }
}
