export interface DayWiseFinishingProductionResponse {

      id: number;

  finishingPlanId: number;

  finishingPlanCode: string;

  date: string;

  passQty: number;

  rejectQty: number;

  remarks: string;

  styleNo: string;

  buyerName: string;
  createdAt: string | null;   
}
