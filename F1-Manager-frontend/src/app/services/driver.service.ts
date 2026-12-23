import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { DriverDTO, DriverReadDTO } from '../models/driver.model';

@Injectable({
  providedIn: 'root'
})
export class DriverService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllDrivers(): Observable<DriverReadDTO[]> {
    return this.http.get<DriverReadDTO[]>(`${this.apiUrl}/drivers`);
  }

  getDriversByTeamId(teamId: string): Observable<DriverReadDTO[]> {
    return this.http.get<DriverReadDTO[]>(`${this.apiUrl}/teams/${teamId}/drivers`);
  }

  /**
   * DriverController udostępnia listę kierowców zespołu pod GET /api/teams/{teamId}/drivers,
   * więc pojedynczego kierowcę wyszukujemy na podstawie jego UUID z tej listy.
   */
  getDriverById(teamId: string, driverId: string): Observable<DriverReadDTO | undefined> {
    return this.getDriversByTeamId(teamId).pipe(
      map((drivers) => drivers.find((d) => d.id === driverId))
    );
  }

  addDriver(teamId: string, driver: DriverDTO): Observable<DriverReadDTO> {
    return this.http.post<DriverReadDTO>(`${this.apiUrl}/teams/${teamId}/drivers`, driver);
  }

  updateDriver(teamId: string, driverId: string, driver: DriverDTO): Observable<DriverReadDTO> {
    return this.http.put<DriverReadDTO>(
      `${this.apiUrl}/teams/${teamId}/drivers/${driverId}`,
      driver
    );
  }

  /**
   * Backend (DriverController.deleteDriver) udostępnia DELETE /api/drivers/{id}
   * i zwraca ResponseEntity<String> (text/plain).
   */
  deleteDriver(driverId: string): Observable<string> {
    return this.http.delete(`${this.apiUrl}/drivers/${driverId}`, { responseType: 'text' });
  }
}
