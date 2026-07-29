import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ShipmentRequest } from '../models/shipment-request';
import { ShipmentResponse } from '../models/shipment-response';
import { PackingPlanResponse } from '../../production/packing-plan/models/packing-plan-response';

@Injectable({
  providedIn: 'root',
})
export class ShipmentService {

    private apiUrl = `${environment.apiUrl}/shipments`;

  constructor(
    private http: HttpClient
  ) {}

  // ==========================
  // Create Shipment
  // ==========================

  createShipment(
    request: ShipmentRequest
  ): Observable<ShipmentResponse> {

    return this.http.post<ShipmentResponse>(
      this.apiUrl,
      request
    );

  }

  // ==========================
  // Update Shipment
  // ==========================

  updateShipment(
    id: number,
    request: ShipmentRequest
  ): Observable<ShipmentResponse> {

    return this.http.put<ShipmentResponse>(
      `${this.apiUrl}/${id}`,
      request
    );

  }

  // ==========================
  // Get Shipment By Id
  // ==========================

  getShipmentById(
    id: number
  ): Observable<ShipmentResponse> {

    return this.http.get<ShipmentResponse>(
      `${this.apiUrl}/${id}`
    );

  }

  // ==========================
  // Get All Shipments
  // ==========================

  getAllShipments(): Observable<ShipmentResponse[]> {

    return this.http.get<ShipmentResponse[]>(
      this.apiUrl
    );

  }

  // ==========================
  // Delete Shipment
  // ==========================

  deleteShipment(
    id: number
  ): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );

  }

  // ==========================
  // Available Packing Plans
  // ==========================

  getAvailablePackingPlans(): Observable<PackingPlanResponse[]> {

    return this.http.get<PackingPlanResponse[]>(
      `${this.apiUrl}/available-packing-plans`
    );

  }

  // ==========================
  // Mark As Shipped
  // ==========================

  markAsShipped(
    id: number
  ): Observable<ShipmentResponse> {

    return this.http.put<ShipmentResponse>(
      `${this.apiUrl}/${id}/ship`,
      {}
    );

  }

}
