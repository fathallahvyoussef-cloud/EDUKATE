import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { TeacherComponent } from './components/teacher/teacher.component';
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
import { EditTeacherComponent } from './components/edit-teacher/edit-teacher.component';


const routes: Routes = [
  {path:'' , component:HomeComponent},
  {path:'teacher' , component:TeacherComponent},
  {path:'add-course' , component:AjoutCoursComponent},
  {path:'login' , component:LoginComponent},
  {path:'courses' , component:TableCoursesComponent},
  {path:'student' , component:StudentComponent},
  {path:'add-note' , component:AjoutNoteComponent},
  {path:'notes' , component:TableNotesComponent},
  {path:'parent' , component:ParentComponent},
  {path:'add-class' , component:AjoutClassComponent},
  {path:'classes' , component:TableClassComponent},
  {path:'validation' , component:ValidationComponent},
  {path:'dashboardAdmin' , component:DashboardAdminComponent},
  {path:'dashboardTeacher' , component:DashboardTeacherComponent},
  {path:'dashboardStudent' , component:DashboardStudentComponent},
  {path:'dashboardParent' , component:DashboardParentComponent},
  {path:'edit-teacher/:id' , component:EditTeacherComponent}


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
