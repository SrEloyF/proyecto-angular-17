import { Component, OnInit, } from '@angular/core';
import { PostsService } from '../../services/posts.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [],
  templateUrl: './posts.component.html',
  styles: ``
})
export class PostsComponent implements OnInit {

  posts: Post[] = [];

  constructor(public postService: PostsService){
  }

  ngOnInit(): void {
    this.getPosts();
  }

  getPosts(){
    this.postService.getPosts().subscribe({
      next: (data) => this.posts = data,
      error: (err) => console.error('Error al cargar posts:', err)
    });
  }
}
