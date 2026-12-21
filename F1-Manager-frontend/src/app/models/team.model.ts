/**
 * DTO zwracane przez backend (GET /api/teams oraz GET /api/teams/{id})
 * Odpowiada klasie F1.DTO.Teams.TeamReadDTO
 */
export interface TeamReadDTO {
  id: string;
  name: string;
  teamLeader: string;
  firstEntry: number;
  championshipsWon: number;
}

/**
 * DTO wysyłane przy tworzeniu i edycji zespołu (POST /api/teams, PUT /api/teams/{id})
 * Odpowiada klasie F1.DTO.Teams.TeamDTO
 */
export interface TeamDTO {
  name: string;
  teamLeader: string;
  firstEntry: number;
  totalRaces: number;
  racesWon: number;
  championshipsWon: number;
}
