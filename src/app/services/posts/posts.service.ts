import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Post } from '../../models/post.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  readonly API_URL = environment.domain;

  constructor(private http: HttpClient) {}

  getPosts(){
    return this.http.get<Post[]>(`${this.API_URL}/posts`);
  }
}
