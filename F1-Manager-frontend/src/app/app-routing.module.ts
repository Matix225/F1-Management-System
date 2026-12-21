import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TeamsListComponent } from './components/teams-list/teams-list.component';
import { TeamAddComponent } from './components/team-add/team-add.component';
import { TeamEditComponent } from './components/team-edit/team-edit.component';
import { TeamDetailsComponent } from './components/team-details/team-details.component';
import { DriverAddComponent } from './components/driver-add/driver-add.component';
import { DriverEditComponent } from './components/driver-edit/driver-edit.component';
import { DriverDetailsComponent } from './components/driver-details/driver-details.component';

const routes: Routes = [
  { path: '', redirectTo: 'teams', pathMatch: 'full' },

  // Zadanie 1: Lista wszystkich kategorii (zespołów F1) z możliwością usuwania
  { path: 'teams', component: TeamsListComponent },

  // Zadanie 2: Formularz dodawania nowej kategorii (zespołu)
  { path: 'teams/add', component: TeamAddComponent },

  // Zadanie 3: Formularz edycji istniejącej kategorii (parametr ścieżki :teamId)
  { path: 'teams/:teamId/edit', component: TeamEditComponent },

  // Zadanie 4: Szczegóły kategorii oraz lista jej elementów (kierowców)
  { path: 'teams/:teamId', component: TeamDetailsComponent },

  // Zadanie 5: Formularz dodawania nowego elementu (kierowcy) do kategorii :teamId
  { path: 'teams/:teamId/drivers/add', component: DriverAddComponent },

  // Zadanie 6: Formularz edycji istniejącego elementu (:teamId oraz :driverId)
  { path: 'teams/:teamId/drivers/:driverId/edit', component: DriverEditComponent },

  // Zadanie 7: Szczegóły wybranego elementu (:teamId oraz :driverId)
  { path: 'teams/:teamId/drivers/:driverId', component: DriverDetailsComponent },

  { path: '**', redirectTo: 'teams' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
