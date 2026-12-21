import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DriverService } from '../../services/driver.service';
import { DriverDTO } from '../../models/driver.model';

@Component({
  selector: 'app-driver-edit',
  templateUrl: './driver-edit.component.html',
  styleUrls: ['./driver-edit.component.css'],
  standalone: false
})
export class DriverEditComponent implements OnInit {
  teamId = '';
  driverId = '';
  driverForm!: FormGroup;
  loading = true;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private driverService: DriverService
  ) {}

  ngOnInit(): void {
    this.driverForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      age: [25, [Validators.required, Validators.min(16)]],
      raceNumber: [1, [Validators.required, Validators.min(1), Validators.max(99)]],
      racesEntered: [0, [Validators.required, Validators.min(0)]],
      racesWon: [0, [Validators.required, Validators.min(0)]],
      titlesWon: [0, [Validators.required, Validators.min(0)]]
    });

    const teamParam = this.route.snapshot.paramMap.get('teamId');
    const driverParam = this.route.snapshot.paramMap.get('driverId');

    if (!teamParam || !driverParam) {
      this.errorMessage = 'Brak identyfikatora zespołu lub kierowcy w adresie URL.';
      this.loading = false;
      return;
    }

    this.teamId = teamParam;
    this.driverId = driverParam;
    this.loadDriver();
  }

  loadDriver(): void {
    this.loading = true;
    this.driverService.getDriverById(this.teamId, this.driverId).subscribe({
      next: (driver) => {
        if (!driver) {
          this.errorMessage = 'Nie znaleziono kierowcy o podanym identyfikatorze w tym zespole.';
          this.loading = false;
          return;
        }

        // Wypełnienie formularza oryginalnymi danymi pobranymi z backendu
        this.driverForm.patchValue({
          firstName: driver.firstName,
          lastName: driver.lastName,
          raceNumber: driver.raceNumber,
          age: 25,
          racesEntered: 0,
          racesWon: 0,
          titlesWon: 0
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Błąd pobierania danych kierowcy:', err);
        this.errorMessage = 'Nie udało się pobrać danych kierowcy.';
        this.loading = false;
      }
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

    this.driverService.updateDriver(this.teamId, this.driverId, payload).subscribe({
      next: () => {
        this.router.navigate(['/teams', this.teamId]);
      },
      error: (err) => {
        console.error('Błąd aktualizacji kierowcy:', err);
        this.errorMessage = 'Nie udało się zaktualizować danych kierowcy.';
        this.submitting = false;
      }
    });
  }
}
