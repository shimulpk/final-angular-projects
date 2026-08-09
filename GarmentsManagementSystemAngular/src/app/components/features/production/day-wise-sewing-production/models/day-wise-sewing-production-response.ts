export interface DayWiseSewingProductionResponse {

     id: number;

  sewingPlanId: number;

  sewingPlanCode: string;

  productionLineId: number;

  lineId: string;

  date: string;

  achievedQuantity: number;

  rejectionQty: number;

  styleNo: string;

  orderNo: string;
    createdAt: string | null;   // Optional field for createdAt timestamp

}
