import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PackingPlanResponse } from '../../../production/packing-plan/models/packing-plan-response';
import { ShipmentService } from '../../services/shipment.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ShipmentRequest } from '../../models/shipment-request';

@Component({
  selector: 'app-shipment-form',
   standalone: true,
  imports: [ CommonModule, ReactiveFormsModule],
  templateUrl: './shipment-form.html',
  styleUrl: './shipment-form.css',
})
export class ShipmentForm implements OnInit{


   shipmentForm!: FormGroup;

  packingPlans: PackingPlanResponse[] = [];

  selectedPackingPlan?: PackingPlanResponse;

  shipmentId?: number;

  isEditMode = false;

  loading = false;

  constructor(

    private fb: FormBuilder,

    private shipmentService: ShipmentService,

    private router: Router,

    private route: ActivatedRoute,
     private cdr: ChangeDetectorRef

  ) {}


  ngOnInit(): void {

    this.initializeForm();

    this.loadAvailablePackingPlans();

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.shipmentId = +id;

      this.isEditMode = true;

      this.loadShipment(this.shipmentId);

    }

  }

  // =====================================
  // Form Initialize
  // =====================================

  initializeForm(): void {

    this.shipmentForm = this.fb.group({

      packingPlanId: [
        null,
        Validators.required
      ],

      shipmentDate: [
        '',
        Validators.required
      ],

      remarks: ['']

    });

  }

  // =====================================
  // Load Available Packing Plans
  // =====================================

  loadAvailablePackingPlans(): void {

    this.shipmentService
      .getAvailablePackingPlans()
      .subscribe({

        next: (data) => {

          this.packingPlans = data;
           this.cdr.detectChanges();

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  // =====================================
  // Packing Plan Change
  // =====================================

  onPackingPlanChange(): void {

    const id =
      Number(
        this.shipmentForm.value.packingPlanId
      );

    this.selectedPackingPlan =
      this.packingPlans.find(
        x => x.id === id
      );

     this.cdr.detectChanges();

  }

  // =====================================
  // Load Shipment (Edit)
  // =====================================

  loadShipment(id: number): void {

    this.shipmentService
      .getShipmentById(id)
      .subscribe({

        next: (data) => {

          this.shipmentForm.patchValue({

            packingPlanId:
              data.packingPlanId,

            shipmentDate:
              data.shipmentDate,

            remarks:
              data.remarks

          });

           this.cdr.detectChanges();

        },

        error: err =>

          console.error(err)

      });

  }

  // =====================================
  // Submit
  // =====================================

  onSubmit(): void {

    if (this.shipmentForm.invalid) {

      this.shipmentForm.markAllAsTouched();

      return;

    }

    const request: ShipmentRequest =
      this.shipmentForm.value;

    this.loading = true;

    if (this.isEditMode) {

      this.shipmentService
        .updateShipment(
          this.shipmentId!,
          request
        )
        .subscribe({

          next: () => {

            this.loading = false;

            this.router.navigate([
              '/shipments'
            ]);

          },

          error: err => {

            this.loading = false;

            console.error(err);

          }

        });

    } else {

      this.shipmentService
        .createShipment(request)
        .subscribe({

          next: () => {

            this.loading = false;

            this.router.navigate([
              '/shipments'
            ]);

          },

          error: err => {

            this.loading = false;

            console.error(err);

          }

        });

    }

  }

  // =====================================
  // Cancel
  // =====================================

  cancel(): void {

    this.router.navigate([
      '/shipments'
    ]);

  }


}
