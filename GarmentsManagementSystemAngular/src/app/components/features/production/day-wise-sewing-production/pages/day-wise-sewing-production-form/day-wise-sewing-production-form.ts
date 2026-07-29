import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SewingPlanResponse } from '../../../sewing-plan/models/sewing-plan-response';
import { ProductionLineResponse } from '../../../production-line/models/production-line-response';
import { SewingPlanProgressResponse } from '../../models/sewing-plan-progress-response';
import { DayWiseSewingProductionService } from '../../services/day-wise-sewing-production.service';
import { SewingPlanService } from '../../../sewing-plan/services/sewing-plan.service';
import { ProductionLineService } from '../../../production-line/services/production-line.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-day-wise-sewing-production-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  templateUrl: './day-wise-sewing-production-form.html',
  styleUrl: './day-wise-sewing-production-form.css',
})
export class DayWiseSewingProductionForm implements OnInit {
  form!: FormGroup;
  id = 0;
  isEdit = false;
  saving = false;
  sewingPlans: SewingPlanResponse[] = [];
  productionLines: ProductionLineResponse[] = [];
  progress?: SewingPlanProgressResponse;

  constructor(
    private fb: FormBuilder,
    private service: DayWiseSewingProductionService,
    private sewingPlanService: SewingPlanService,
    private productionLineService: ProductionLineService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.loadSewingPlans();
    this.loadProductionLines();

    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.isEdit = true;
      this.loadById();
    }
  }

  createForm(): void {
    this.form = this.fb.group({
      sewingPlanId: ['', Validators.required],
      productionLineId: ['', Validators.required],
      date: ['', Validators.required],
      achievedQuantity: ['', Validators.required],
      rejectionQty: [0]
    });

    // ১. valueChanges-এ সরাসরি subscribe না করে distinct/check রাখা ভালো, 
    // অথবা সিলেক্ট করার সাথে সাথে loadProgress কল করা:
    this.form.get('sewingPlanId')?.valueChanges.subscribe((val) => {
      if (val) {
        this.loadProgress();
      }
    });

    this.form.get('productionLineId')?.valueChanges.subscribe((val) => {
      if (val) {
        this.loadProgress();
      }
    });
  }

  loadSewingPlans(): void {
    this.sewingPlanService.getAvailableForDayWiseProduction().subscribe({
      next: (res) => {
        this.sewingPlans = res;
        this.cdr.markForCheck(); // ড্রপডাউনের লিস্ট যাতে ১ম ক্লিকেই রেন্ডার হয়
      }
    });
  }

  loadProductionLines(): void {
    this.productionLineService.getAll().subscribe({
      next: (res) => {
        this.productionLines = res;
        this.cdr.markForCheck(); // ড্রপডাউনের লিস্ট রেন্ডার নিশ্চিত করে
      }
    });
  }

  loadById(): void {
    this.service.getById(this.id).subscribe({
      next: (res) => {
        this.form.patchValue(res, { emitEvent: false }); // emitEvent false করা হয়েছে যাতে অযথা আবার valueChanges ফায়ার না হয়
        this.loadProgress(); // ডেটা প্যাচ হওয়ার পর Progress লোড করুন
        this.cdr.markForCheck();
      }
    });
  }

  loadProgress(): void {
    const sewingPlanId = this.form.get('sewingPlanId')?.value;
    const productionLineId = this.form.get('productionLineId')?.value;

    if (!sewingPlanId || !productionLineId) {
      this.progress = undefined;
      this.cdr.markForCheck();
      return;
    }

    this.service.getProgress(sewingPlanId, productionLineId).subscribe({
      next: (res) => {
        this.progress = res;
        // detectChanges() এর জায়গায় markForCheck() ব্যবহার করুন
        this.cdr.markForCheck(); 
      },
      error: () => {
        this.progress = undefined;
        this.cdr.markForCheck();
      }
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;

    if (this.isEdit) {
      this.service.update(this.id, this.form.value).subscribe({
        next: () => {
          this.saving = false;
          this.router.navigate(['/sewing-production']);
        },
        error: (err) => {
          console.error(err);
          this.saving = false;
        }
      });
    } else {
      this.service.create(this.form.value).subscribe({
        next: () => {
          this.saving = false;
          this.router.navigate(['/sewing-production']);
        },
        error: (err) => {
          console.error(err);
          this.saving = false;
        }
      });
    }
  }
}