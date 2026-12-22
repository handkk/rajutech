import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  standalone: false,
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent implements OnInit {

  currentYear: number = new Date().getFullYear();

  constructor(
    private title: Title
  ) { }

  ngOnInit(): void {
    this.title.setTitle('Rajesh Keerthi - Technology Analyst');
  }

}
