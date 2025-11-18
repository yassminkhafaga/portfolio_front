import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicesPageService } from '../../services/serv';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent implements OnInit {

  header: any = {};
  services: any[] = [];

  constructor(private api: ServicesPageService) {}

  ngOnInit() {
    this.api.getServicesPage().subscribe(data => {
      this.header = data.header;
      this.services = data.services;
    });
  }

}
