import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('drivers')
export class DriversController {
  private drivers = [
    { id: 1, name: 'Lewis Hamilton', team: 'Mercedes' },
    { id: 2, name: 'Max Verstappen', team: 'Red Bull' },
  ];

  @Get()
  getDrivers() {
    return this.drivers;
  }

  @Post()
  addDriver(@Body() driver: any) {
    this.drivers.push({ id: this.drivers.length + 1, ...driver });
    return { message: 'Piloto agregado correctamente', driver };
  }
}
