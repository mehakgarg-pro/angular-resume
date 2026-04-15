import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-industry-exposure',
  standalone: true,
  imports: [CommonModule],   // ✅ ADD THIS
  templateUrl: './industry-exposure.component.html'
})
export class IndustryExposureComponent {
  internship = "Web Development Intern";
  experience = "Fresher";
  projects = [
    "Placement & Internship Management System",
    "E-commerce Website"
  ];
}