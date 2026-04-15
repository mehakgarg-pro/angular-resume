import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-qualification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qualification.component.html'
})
export class QualificationComponent {
  qualifications = [
    "10th - CBSE",
    "12th - CBSE",
    "BCA - Graduated",
    "MCA - Pursuing"
  ];

  github = "https://github.com/mehakgarg-pro";
  linkedin = "www.linkedin.com/in/mehak-garg-7543872b7";
}