import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ShipmentResponse } from '../../models/shipment-response';
import { ShipmentService } from '../../services/shipment.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-shipment-details',
   standalone: true,
  imports: [ CommonModule],
  templateUrl: './shipment-details.html',
  styleUrl: './shipment-details.css',
})
export class ShipmentDetails implements OnInit{


    shipment!: ShipmentResponse;

  loading = false;

  constructor(

    private shipmentService: ShipmentService,

    private route: ActivatedRoute,

    private router: Router,

    private cdr: ChangeDetectorRef

  ) { }


 ngOnInit(): void {

    const id = Number(

      this.route.snapshot.paramMap.get('id')

    );

    this.loadShipment(id);

  }

  // ====================================
  // Load Shipment Details
  // ====================================

  loadShipment(id: number): void {

    this.loading = true;

    this.shipmentService
      .getShipmentById(id)
      .subscribe({

        next: (response: ShipmentResponse) => {

          this.shipment = response;

          this.loading = false;

          this.cdr.detectChanges();

        },

        error: error => {

          console.error(error);

          this.loading = false;

        }

      });

  }

  // ====================================
  // Back
  // ====================================

  back(): void {

    this.router.navigate([
      '/shipments'
    ]);

  }

  // ====================================
  // Edit
  // ====================================

  edit(): void {

    this.router.navigate([
      '/shipments/edit',
      this.shipment.id
    ]);

  }

  // ====================================
  // Mark As Shipped
  // ====================================

  markAsShipped(): void {

    if (!confirm(
      'Are you sure to complete this shipment?'
    )) {

      return;

    }

    this.shipmentService
      .markAsShipped(this.shipment.id)
      .subscribe({

        next: () => {

          alert('Shipment Completed Successfully');

          this.loadShipment(
            this.shipment.id
          );

        },

        error: error => {

          console.error(error);

        }

      });

  }


}
