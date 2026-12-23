import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TeamsListComponent } from './components/teams-list/teams-list.component';
import { TeamAddComponent } from './components/team-add/team-add.component';
import { TeamEditComponent } from './components/team-edit/team-edit.component';
import { TeamDetailsComponent } from './components/team-details/team-details.component';
import { DriverAddComponent } from './components/driver-add/driver-add.component';
import { DriverEditComponent } from './components/driver-edit/driver-edit.component';
import { DriverDetailsComponent } from './components/driver-details/driver-details.component';

@NgModule({
  declarations: [
    AppComponent,
    TeamsListComponent,
    TeamAddComponent,
    TeamEditComponent,
    TeamDetailsComponent,
    DriverAddComponent,
    DriverEditComponent,
    DriverDetailsComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule {}
