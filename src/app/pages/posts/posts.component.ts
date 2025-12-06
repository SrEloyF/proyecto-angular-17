import { Component } from '@angular/core';
import { PostsService } from '../../services/posts/posts.service';
import { UsersService } from '../../services/users/users.service';
import { Post } from '../../models/post.model';
import { User } from '../../models/user.model';
import { combineLatest, map, catchError, startWith, of, Observable } from 'rxjs';
import { RouterModule } from '@angular/router';
import { AsyncPipe } from '@angular/common';

interface PostWithUser extends Post {
  user: User;
}

interface PostWithUserState {
  data: PostWithUser[] | null;
  loading: boolean;
  error: any | null;
}

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [RouterModule, AsyncPipe],
  templateUrl: './posts.component.html',
})
export class PostsComponent {
  postsState$: Observable<PostWithUserState>;
  posts: PostWithUser[] = [];

  constructor(
    private postService: PostsService,
    private userService: UsersService
  ) {
    this.postsState$ = combineLatest([
      this.postService.getPosts(),
      this.userService.getUsers()
    ]).pipe(
      map(([posts, users]) => {
        const userMap = new Map(users.map(u => [u.id_usuario, u]));
        const postsWithUsers = posts.map(post => ({
          ...post,
          user: userMap.get(post.id_usuario)!
        }));
        return { data: postsWithUsers, loading: false, error: null };
      }),
      catchError(error => {
        console.error('Error al cargar datos:', error);
        return of({ data: null, loading: false, error });
      }),
      startWith({ data: null, loading: true, error: null })
    );
  }
}
