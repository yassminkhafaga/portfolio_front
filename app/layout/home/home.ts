import { Component, OnInit } from '@angular/core';
import { HomeService, HomeD } from '../../services/home';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  homeData?: HomeD;

  constructor(private homeService: HomeService) {}

 ngOnInit(): void {
  this.homeService.getHome().subscribe(
    (data: HomeD) => {
      this.homeData = data;
      console.log(data);
    },
    (err: any) => console.error(err)
  );
}
}
