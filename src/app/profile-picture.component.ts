import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile-picture',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-picture.component.html'
})
export class ProfilePictureComponent {
  imageUrl = "assets/profile.jpeg";
}