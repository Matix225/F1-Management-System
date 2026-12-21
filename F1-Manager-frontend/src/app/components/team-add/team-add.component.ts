import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TeamService } from '../../services/team.service';
import { TeamDTO } from '../../models/team.model';

@Component({
  selector: 'app-team-add',
  templateUrl: './team-add.component.html',
  styleUrls: ['./team-add.component.css'],
  standalone: false
})
export class TeamAddComponent implements OnInit {
  teamForm!: FormGroup;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private teamService: TeamService,
    private router: Router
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
  }

  onSubmit(): void {
    if (this.teamForm.invalid) {
      this.teamForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    const payload: TeamDTO = this.teamForm.value;

    this.teamService.addTeam(payload).subscribe({
      next: () => {
        this.router.navigate(['/teams']);
      },
      error: (err) => {
        console.error('Błąd podczas dodawania zespołu:', err);
        this.errorMessage =
          'Nie udało się dodać zespołu. Sprawdź poprawność pól (nazwa zespołu i szef zespołu muszą być unikalne).';
        this.submitting = false;
      }
    });
  }
}
