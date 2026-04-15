import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact-details.component.html'
})
export class ContactDetailsComponent {
  address = "Delhi, India";
  email = "mehakgarg1144@gmail.com";
  phone = "9654181959";
}