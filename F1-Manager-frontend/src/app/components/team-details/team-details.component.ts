import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { TeamReadDTO } from '../../models/team.model';
import { DriverReadDTO } from '../../models/driver.model';
import { TeamService } from '../../services/team.service';
import { DriverService } from '../../services/driver.service';

@Component({
  selector: 'app-team-details',
  templateUrl: './team-details.component.html',
  styleUrls: ['./team-details.component.css'],
  standalone: false
})
export class TeamDetailsComponent implements OnInit {
  teamId = '';
  team: TeamReadDTO | null = null;
  drivers: DriverReadDTO[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private teamService: TeamService,
    private driverService: DriverService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('teamId');
    if (!idParam) {
      this.errorMessage = 'Brak identyfikatora zespołu w parametrach ścieżki.';
      this.loading = false;
      return;
    }

    this.teamId = idParam;
    this.loadTeamAndDrivers();
  }

  loadTeamAndDrivers(): void {
    this.loading = true;
    this.errorMessage = '';

    forkJoin({
      team: this.teamService.getTeamById(this.teamId),
      drivers: this.driverService.getDriversByTeamId(this.teamId)
    }).subscribe({
      next: ({ team, drivers }) => {
        this.team = team;
        this.drivers = drivers;
        this.loading = false;
      },
      error: (err) => {
        console.error('Błąd pobierania szczegółów zespołu i kierowców:', err);
        this.errorMessage = 'Nie udało się pobrać szczegółów zespołu lub listy kierowców.';
        this.loading = false;
      }
    });
  }

  onDeleteDriver(driver: DriverReadDTO): void {
    const confirmed = confirm(
      `Czy na pewno chcesz usunąć kierowcę ${driver.firstName} ${driver.lastName} (#${driver.raceNumber})?`
    );
    if (!confirmed) {
      return;
    }

    this.driverService.deleteDriver(driver.id).subscribe({
      next: () => {
        this.drivers = this.drivers.filter((d) => d.id !== driver.id);
      },
      error: (err) => {
        console.error('Błąd podczas usuwania kierowcy:', err);
        this.errorMessage = `Nie udało się usunąć kierowcy ${driver.firstName} ${driver.lastName}.`;
      }
    });
  }
}
