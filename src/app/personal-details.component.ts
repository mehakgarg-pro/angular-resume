import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personal-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './personal-details.component.html'
})
export class PersonalDetailsComponent {
  name = "Mehak Garg";
  dob = "01 Aug 2004";
  gender = "Female";
  nationality = "Indian";
}