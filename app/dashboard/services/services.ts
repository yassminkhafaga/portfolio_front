import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServicesPageService } from '../../services/serv';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class ServicesDashboardComponent implements OnInit {

  header = { title: '', subtitle: '' };
  services: any[] = [];
  newService = { title: '', description: '' };

  constructor(private api: ServicesPageService) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.api.getServicesPage().subscribe(data => {
      this.header = data.header || { title: '', subtitle: '' };
      this.services = data.services || [];
    });
  }

  saveHeader() {
    this.api.updateHeader(this.header).subscribe(() => {
      alert("Header updated!");
    });
  }

  addService() {
    this.api.addService(this.newService).subscribe(() => {
      this.newService = { title: '', description: '' };
      this.loadAll();
    });
  }

  updateService(item: any) {
    this.api.updateService(item._id, item).subscribe(() => {
      alert("Service updated!");
    });
  }

  deleteService(id: string) {
    this.api.deleteService(id).subscribe(() => {
      this.loadAll();
    });
  }
}
