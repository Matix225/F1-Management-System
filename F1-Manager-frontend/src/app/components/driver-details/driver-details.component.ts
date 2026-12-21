import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DriverReadDTO } from '../../models/driver.model';
import { DriverService } from '../../services/driver.service';

@Component({
  selector: 'app-driver-details',
  templateUrl: './driver-details.component.html',
  styleUrls: ['./driver-details.component.css'],
  standalone: false
})
export class DriverDetailsComponent implements OnInit {
  teamId = '';
  driverId = '';
  driver: DriverReadDTO | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private driverService: DriverService
  ) {}

  ngOnInit(): void {
    const teamParam = this.route.snapshot.paramMap.get('teamId');
    const driverParam = this.route.snapshot.paramMap.get('driverId');

    if (!teamParam || !driverParam) {
      this.errorMessage = 'Brak parametrów ścieżki (teamId lub driverId).';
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
          this.errorMessage = 'Nie znaleziono kierowcy o podanym identyfikatorze.';
        } else {
          this.driver = driver;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Błąd pobierania szczegółów kierowcy:', err);
        this.errorMessage = 'Nie udało się pobrać szczegółów kierowcy.';
        this.loading = false;
      }
    });
  }

  onDeleteDriver(): void {
    if (!this.driver) {
      return;
    }

    const confirmed = confirm(
      `Czy na pewno chcesz usunąć kierowcę ${this.driver.firstName} ${this.driver.lastName}?`
    );
    if (!confirmed) {
      return;
    }

    this.driverService.deleteDriver(this.driver.id).subscribe({
      next: () => {
        this.router.navigate(['/teams', this.teamId]);
      },
      error: (err) => {
        console.error('Błąd podczas usuwania kierowcy:', err);
        this.errorMessage = 'Nie udało się usunąć kierowcy.';
      }
    });
  }
}
