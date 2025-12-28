import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footer } from "./footer/footer";

import { About } from "./Pages/about/about";  
import { Exinterpolation } from "./exinterpolation/exinterpolation";


@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet, Footer, Exinterpolation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('samplepro');
}
