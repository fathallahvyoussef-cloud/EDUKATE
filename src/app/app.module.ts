import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'
import { NgSelectModule } from '@ng-select/ng-select';

import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';  
import { NgbModule } from '@ng-bootstrap/ng-bootstrap'; 
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CarouselModule } from 'ngx-owl-carousel-o';



import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { FeatureComponent } from './components/feature/feature.component';
import { CoursesComponent } from './components/courses/courses.component';
import { TeamComponent } from './components/team/team.component';
import { TestimonialComponent } from './components/testimonial/testimonial.component';
import { StartComponent } from './components/start/start.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { TeacherComponent } from './components/teacher/teacher.component';
import { AboutComponent } from './components/about/about.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AjoutCoursComponent } from './components/ajout-cours/ajout-cours.component';
import { LoginComponent } from './components/login/login.component';
import { TableCoursesComponent } from './components/table-courses/table-courses.component';
import { StudentComponent } from './components/student/student.component';
import { AjoutNoteComponent } from './components/ajout-note/ajout-note.component';
import { TableNotesComponent } from './components/table-notes/table-notes.component';
import { ParentComponent } from './components/parent/parent.component';
import { AjoutClassComponent } from './components/ajout-class/ajout-class.component';
import { TableClassComponent } from './components/table-class/table-class.component';
import { ValidationComponent } from './components/validation/validation.component';
import { DashboardAdminComponent } from './components/dashboard-admin/dashboard-admin.component';
import { DashboardTeacherComponent } from './components/dashboard-teacher/dashboard-teacher.component';
import { DashboardStudentComponent } from './components/dashboard-student/dashboard-student.component';
import { DashboardParentComponent } from './components/dashboard-parent/dashboard-parent.component';
import { TableUsersComponent } from './components/table-users/table-users.component';
import { EditTeacherComponent } from './components/edit-teacher/edit-teacher.component';
import { ViewStudentComponent } from './components/view-student/view-student.component';
import { MyFilterPipe } from './pipes/my-filter.pipe';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    FeatureComponent,
    CoursesComponent,
    TeamComponent,
    TestimonialComponent,
    StartComponent,
    CarouselComponent,
    TeacherComponent,
    AboutComponent,
    AjoutCoursComponent,
    LoginComponent,
    TableCoursesComponent,
    StudentComponent,
    AjoutNoteComponent,
    TableNotesComponent,
    ParentComponent,
    AjoutClassComponent,
    TableClassComponent,
    ValidationComponent,
    DashboardAdminComponent,
    DashboardTeacherComponent,
    DashboardStudentComponent,
    DashboardParentComponent,
    TableUsersComponent,
    EditTeacherComponent,
    ViewStudentComponent,
    MyFilterPipe
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, // TDF
    NgbCarouselModule,  // Add NgbCarouselModule to the imports array
    NgbModule,
    BrowserAnimationsModule,
    CarouselModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgSelectModule

  ],
  
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
