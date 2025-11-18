// home.component.ts
import { Component, OnInit } from '@angular/core';
import { HomeService, HomeD } from '../../services/home';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ← مهم جدًا للـ ngModel

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'] // تأكدي اسم الملف
})
export class Home implements OnInit {

  homeData: HomeD = {
    backgroundImage: '',
    name: '',
    job: '',
    socials: {}
  };

  constructor(private homeService: HomeService) {}

  ngOnInit(): void {
    this.homeService.getHome().subscribe(
      (data: HomeD) => {
        this.homeData = data;
        console.log('Home data:', data);
      },
      (err) => console.error(err)
    );
  }

  updateHome() {
    if (!this.homeData._id) return;

    this.homeService.updateHome(this.homeData._id, this.homeData).subscribe(
      (data) => {
        console.log('Updated:', data);
        alert('Home updated successfully!');
      },
      (err) => console.error(err)
    );
  }
}
