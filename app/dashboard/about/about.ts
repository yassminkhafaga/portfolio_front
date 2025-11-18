import { Component, OnInit } from '@angular/core';
import { AboutService, AboutD, Career } from '../../services/about';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutDashboard implements OnInit {

  aboutData: AboutD = {
    header: '',
    description: '',
    imageUrl: '',
    career: []
  };

  constructor(private aboutService: AboutService) {}

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe(
      (data: AboutD) => {
        this.aboutData = data;
        console.log('About data:', data);
      },
      (err) => console.error(err)
    );
  }

  updateAbout() {
    if (!this.aboutData._id) return;

    this.aboutService.updateAbout( this.aboutData).subscribe(
      (data) => {
        console.log('Updated About:', data);
        alert('About updated successfully!');
      },
      (err) => console.error(err)
    );
  }

  addCareer() {
    this.aboutData.career.push({ title: '', period: '', description: '' });
  }

  removeCareer(index: number) {
    this.aboutData.career.splice(index, 1);
  }
}
