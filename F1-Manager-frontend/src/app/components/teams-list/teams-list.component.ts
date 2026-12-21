import { Component, OnInit } from '@angular/core';
import { TeamReadDTO } from '../../models/team.model';
import { TeamService } from '../../services/team.service';

@Component({
  selector: 'app-teams-list',
  templateUrl: './teams-list.component.html',
  styleUrls: ['./teams-list.component.css'],
  standalone: false
})
export class TeamsListComponent implements OnInit {
  teams: TeamReadDTO[] = [];
  loading = true;
  errorMessage = '';

  constructor(private teamService: TeamService) {}

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.loading = true;
    this.errorMessage = '';
    this.teamService.getAllTeams().subscribe({
      next: (data) => {
        this.teams = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Błąd podczas pobierania zespołów:', err);
        this.errorMessage =
          'Nie udało się pobrać listy zespołów. Upewnij się, że API Gateway (port 8080) oraz mikroserwisy są uruchomione.';
        this.loading = false;
      }
    });
  }

  onDeleteTeam(team: TeamReadDTO): void {
    const confirmed = confirm(
      `Czy na pewno chcesz usunąć zespół "${team.name}" oraz wszystkich przypisanych do niego kierowców?`
    );
    if (!confirmed) {
      return;
    }

    this.teamService.deleteTeam(team.id).subscribe({
      next: () => {
        this.teams = this.teams.filter((t) => t.id !== team.id);
      },
      error: (err) => {
        console.error('Błąd podczas usuwania zespołu:', err);
        this.errorMessage = `Nie udało się usunąć zespołu "${team.name}".`;
      }
    });
  }
}
