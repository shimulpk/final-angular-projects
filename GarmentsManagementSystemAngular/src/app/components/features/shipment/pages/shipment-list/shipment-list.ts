import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ShipmentService } from '../../services/shipment.service';
import { ShipmentResponse } from '../../models/shipment-response';

@Component({
  selector: 'app-shipment-list',
   standalone: true,
  imports: [ CommonModule,RouterModule],
  templateUrl: './shipment-list.html',
  styleUrl: './shipment-list.css',
})
export class ShipmentList implements OnInit{

 shipments: ShipmentResponse[] = [];

  loading = false;

  constructor(

    private shipmentService: ShipmentService,

    private router: Router,

    private cdr: ChangeDetectorRef

  ) { }

  ngOnInit(): void {

    this.loadShipments();

  }

  // ===============================
  // Load All Shipment
  // ===============================

  loadShipments(): void {

    this.loading = true;

    this.shipmentService
      .getAllShipments()
      .subscribe({

        next: (response: ShipmentResponse[]) => {

          this.shipments = response;

          this.loading = false;

          this.cdr.detectChanges();

        },

        error: error => {

          console.error(error);

          this.loading = false;

        }

      });

  }

  // ===============================
  // View Details
  // ===============================

  view(id: number): void {

    this.router.navigate([
      '/shipments/details',
      id
    ]);

  }

  // ===============================
  // Edit
  // ===============================

  edit(id: number): void {

    this.router.navigate([
      '/shipments/edit',
      id
    ]);

  }

  // ===============================
  // Ship
  // ===============================

  ship(id: number): void {

    if (!confirm('Confirm Shipment?')) {

      return;

    }

    this.shipmentService
      .markAsShipped(id)
      .subscribe({

        next: () => {

          alert('Shipment Completed');

          this.loadShipments();

        },

        error: error => {

          console.error(error);

        }

      });

  }


}
