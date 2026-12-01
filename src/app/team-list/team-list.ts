import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TitlesPipe } from '../titles-pipe';

export class Honour {
  competition!: string;
  titles!: number;
  lastWon!: number;
}

export class Team {
  _id!: string;
  name!: string;
  country!: string;
  city!: string;
  stadium!: string;
  founded!: number;
  rating!: number;
  titles!: number;
  description!: string;
  honours!: Honour[];
}

@Component({
  imports: [TitlesPipe],
  selector: 'app-team-list',
  styleUrl: './team-list.css',
  templateUrl: './team-list.html',
})
export class TeamList implements OnInit {
  private http = inject(HttpClient);

  stars = [1, 2, 3, 4, 5];
  teams = signal<Team[]>([]);

  ngOnInit() {
    this.http.get<Team[]>('http://localhost:3000/api/teams')
      .subscribe({
        next: (data) => this.teams.set(data),
        error: (err) => console.log('API error:', err.message)
      });
  }
}