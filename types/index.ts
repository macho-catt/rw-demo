export interface Labor {
  id: string;
  name: string;
  rate: number;
  hours: number;
}

export interface Service {
  id: string;
  name: string;
  concern: string;
  cause: string;
  correction: string;
  labors: Labor[];
}

export interface RepairOrder {
  id: string;
  name: string;
  description: string;
  services: Service[];
}
