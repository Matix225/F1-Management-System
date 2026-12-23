import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { TeamDTO, TeamReadDTO } from '../models/team.model';

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private readonly baseUrl = `${environment.apiUrl}/teams`;

  constructor(private http: HttpClient) {}

  getAllTeams(): Observable<TeamReadDTO[]> {
    return this.http.get<TeamReadDTO[]>(this.baseUrl);
  }

  getTeamById(id: string): Observable<TeamReadDTO> {
    return this.http.get<TeamReadDTO>(`${this.baseUrl}/${id}`);
  }

  addTeam(team: TeamDTO): Observable<TeamReadDTO> {
    return this.http.post<TeamReadDTO>(this.baseUrl, team);
  }

  updateTeam(id: string, team: TeamDTO): Observable<TeamReadDTO> {
    return this.http.put<TeamReadDTO>(`${this.baseUrl}/${id}`, team);
  }

  /**
   * Backend (TeamController.deleteTeam) zwraca ResponseEntity<String> (text/plain),
   * dlatego wymagane jest responseType: 'text'.
   */
  deleteTeam(id: string): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' });
  }
}
