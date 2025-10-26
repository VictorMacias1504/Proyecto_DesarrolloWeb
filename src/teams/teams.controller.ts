import { Controller, Get } from '@nestjs/common';

@Controller('teams')
export class TeamsController {
  @Get()
  getTeams() {
    return [
      { id: 1, name: 'Red Bull Racing' },
      { id: 2, name: 'Ferrari' },
      { id: 3, name: 'Mercedes' },
    ];
  }
}
