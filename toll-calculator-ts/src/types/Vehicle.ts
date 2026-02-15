// Base Vehicle abstract class
export abstract class Vehicle {
  id: string;
  type: string;
  tollFree: boolean;

  constructor(
    id: string,
    type: string,
    tollFree: boolean,
  ) {
    this.id = id;
    this.type = type;
    this.tollFree = tollFree;
  }
}

export enum TollFreeVehicles {
    MOTORCYCLE = 'Motorcycle',
    TRACTOR = 'Tractor',
    EMERGENCY = 'Emergency',
    DIPLOMAT = 'Diplomat',
    FOREIGN = 'Foreign',
    MILITARY = 'Military',
}
export class Car extends Vehicle {

  constructor(
    id: string,
  ) {
    super(id, 'Car', false);
  }

}
export class Motorcycle extends Vehicle {

  constructor(
    id: string,
  ) {
    super(id, 'Motorcycle', true);
  }
}
export class Military extends Vehicle {

  constructor(
    id: string,
  ) {
    super(id, 'Military', true);
  }

}

export class Foreign extends Vehicle {

  constructor(
    id: string,
  ) {
    super(id, 'Foreign', true);
  }

}
export class Diplomat extends Vehicle {

  constructor(
    id: string,
  ) {
    super(id, 'Diplomat', true);
  }

}
export class Emergency extends Vehicle {

  constructor(
    id: string,
  ) {
    super(id, 'Emergency', true);
  }

}
export class Tractor extends Vehicle {

  constructor(
    id: string,
  ) {
    super(id, 'Tractor', true);
  }

}
export const vehicles = Array<Vehicle>(
  new Car('1'),
  new Motorcycle('2'),
  new Military('3'),
  new Foreign('4'),
  new Diplomat('5'),
  new Emergency('6'),
  new Tractor('7'));