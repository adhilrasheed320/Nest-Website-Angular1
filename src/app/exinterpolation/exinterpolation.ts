import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-exinterpolation',
  imports: [CommonModule],
  templateUrl: './exinterpolation.html',
  styleUrl: './exinterpolation.css',
})
export class Exinterpolation {

cards = [
  {
    title: 'Digital Solutions',
    description: 'Innovative digital services to help businesses grow and transform.'
  },
  {
    title: 'Software Development',
    description: 'Custom software solutions built for performance and scalability.'
  },
  {
    title: 'System Integration',
    description: 'Seamless integration of systems and enterprise applications.'
  },
  {
    title: 'Technology Consulting',
    description: 'Expert guidance to drive innovation and digital strategy.'
  }
];
  
} 
