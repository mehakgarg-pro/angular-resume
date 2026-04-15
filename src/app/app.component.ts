// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.css']
// })
// export class AppComponent implements OnInit {

//   name: string = 'Mehak Garg';

//   currentDate: string = '';
//   currentTime: string = '';
//   currentDay: string = '';

//   ngOnInit() {
//     this.updateDateTime();
//     setInterval(() => {
//       this.updateDateTime();
//     }, 1000);
//   }

//   updateDateTime() {
//     const now = new Date();

//     this.currentDate = now.toLocaleDateString();
//     this.currentTime = now.toLocaleTimeString();
//     this.currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// ✅ SAME FOLDER imports (IMPORTANT FIX)
import { PersonalDetailsComponent } from './personal-details.component';
import { ContactDetailsComponent } from './contact-details.component';
import { QualificationComponent } from './qualification.component';
import { IndustryExposureComponent } from './industry-exposure.component';
import { ProfilePictureComponent } from './profile-picture.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    PersonalDetailsComponent,
    ContactDetailsComponent,
    QualificationComponent,
    IndustryExposureComponent,
    ProfilePictureComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {
  currentDate = new Date();
}