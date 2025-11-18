import { Component, OnInit } from '@angular/core';
import { AboutService, AboutD, Career } from '../../services/about';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About implements OnInit {

  aboutData?: AboutD;

  constructor(private aboutService: AboutService) {}

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe(
      (data: AboutD) => {
        this.aboutData = data;
        console.log(data);
      },
      (err: any) => console.error(err)
    );
  }
}
