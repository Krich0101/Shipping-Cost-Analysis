export interface BoothOption {
  id: number;
  option: string;
  priceOneTime: number;
  shippingPerEvent: number;
  monthlyStorage: number;
  yearsOfLife: number;
  laborPeople: number;
  note: string;
}

export interface GlobalAssumptions {
  laborRate: number;
  setupHours: number;
  eventsPerYear: number;
}