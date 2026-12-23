import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DriverService } from '../../services/driver.service';
import { TeamService } from '../../services/team.service';
import { DriverDTO } from '../../models/driver.model';

@Component({
  selector: 'app-driver-add',
  templateUrl: './driver-add.component.html',
  styleUrls: ['./driver-add.component.css'],
  standalone: false
})
export class DriverAddComponent implements OnInit {
  teamId = '';
  teamName = '';
  driverForm!: FormGroup;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private driverService: DriverService,
    private teamService: TeamService
  ) {}

  ngOnInit(): void {
    this.driverForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      age: [22, [Validators.required, Validators.min(16)]],
      raceNumber: [1, [Validators.required, Validators.min(1), Validators.max(99)]],
      racesEntered: [0, [Validators.required, Validators.min(0)]],
      racesWon: [0, [Validators.required, Validators.min(0)]],
      titlesWon: [0, [Validators.required, Validators.min(0)]]
    });

    const idParam = this.route.snapshot.paramMap.get('teamId');
    if (!idParam) {
      this.errorMessage = 'Brak identyfikatora zespołu w parametrach ścieżki.';
      return;
    }

    this.teamId = idParam;
    this.teamService.getTeamById(this.teamId).subscribe({
      next: (team) => (this.teamName = team.name),
      error: () => (this.teamName = this.teamId)
    });
  }

  onSubmit(): void {
    if (this.driverForm.invalid) {
      this.driverForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    const payload: DriverDTO = this.driverForm.value;

    this.driverService.addDriver(this.teamId, payload).subscribe({
      next: () => {
        this.router.navigate(['/teams', this.teamId]);
      },
      error: (err) => {
        console.error('Błąd podczas dodawania kierowcy:', err);
        this.errorMessage =
          'Nie udało się dodać kierowcy. Sprawdź dane (numer startowy 1–99 musi być unikalny w całym systemie).';
        this.submitting = false;
      }
    });
  }
}
