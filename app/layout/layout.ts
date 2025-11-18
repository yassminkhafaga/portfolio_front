import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { Home } from './home/home';
import { About } from './about/about';
import { ServicesComponent } from './services/services';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-layout',
  imports: [Header,Footer,Home,About,ServicesComponent,Contact,],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
