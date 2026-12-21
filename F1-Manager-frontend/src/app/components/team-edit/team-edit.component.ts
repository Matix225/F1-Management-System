import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TeamService } from '../../services/team.service';
import { TeamDTO } from '../../models/team.model';

@Component({
  selector: 'app-team-edit',
  templateUrl: './team-edit.component.html',
  styleUrls: ['./team-edit.component.css'],
  standalone: false
})
export class TeamEditComponent implements OnInit {
  teamId = '';
  teamForm!: FormGroup;
  loading = true;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private teamService: TeamService
  ) {}

  ngOnInit(): void {
    this.teamForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      teamLeader: ['', [Validators.required, Validators.maxLength(100)]],
      firstEntry: [1950, [Validators.required, Validators.min(1950)]],
      totalRaces: [0, [Validators.required, Validators.min(0)]],
      racesWon: [0, [Validators.required, Validators.min(0)]],
      championshipsWon: [0, [Validators.required, Validators.min(0)]]
    });

    const idParam = this.route.snapshot.paramMap.get('teamId');
    if (!idParam) {
      this.errorMessage = 'Brak identyfikatora zespołu w adresie URL.';
      this.loading = false;
      return;
    }

    this.teamId = idParam;
    this.loadTeam();
  }

  loadTeam(): void {
    this.loading = true;
    this.teamService.getTeamById(this.teamId).subscribe({
      next: (team) => {
        // Wypełnienie formularza oryginalnymi wartościami pobranymi z backendu
        this.teamForm.patchValue({
          name: team.name,
          teamLeader: team.teamLeader,
          firstEntry: team.firstEntry,
          championshipsWon: team.championshipsWon,
          totalRaces: 0,
          racesWon: 0
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Błąd pobierania danych zespołu:', err);
        this.errorMessage = 'Nie znaleziono zespołu o podanym identyfikatorze.';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.teamForm.invalid) {
      this.teamForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    const payload: TeamDTO = this.teamForm.value;

    this.teamService.updateTeam(this.teamId, payload).subscribe({
      next: () => {
        this.router.navigate(['/teams']);
      },
      error: (err) => {
        console.error('Błąd aktualizacji zespołu:', err);
        this.errorMessage = 'Nie udało się zaktualizować danych zespołu.';
        this.submitting = false;
      }
    });
  }
}
