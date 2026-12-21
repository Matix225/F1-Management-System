/**
 * DTO zwracane przez backend (GET /api/teams/{teamId}/drivers, GET /api/drivers)
 * Odpowiada klasie F1.DTO.Drivers.DriverReadDTO
 */
export interface DriverReadDTO {
  id: string;
  firstName: string;
  lastName: string;
  raceNumber: number;
  teamName: string;
}

/**
 * DTO wysyłane przy tworzeniu i edycji kierowcy
 * (POST /api/teams/{teamId}/drivers, PUT /api/teams/{teamId}/drivers/{driverId})
 * Odpowiada klasie F1.DTO.Drivers.DriverDTO
 */
export interface DriverDTO {
  firstName: string;
  lastName: string;
  age: number;
  raceNumber: number;
  racesEntered: number;
  racesWon: number;
  titlesWon: number;
}
