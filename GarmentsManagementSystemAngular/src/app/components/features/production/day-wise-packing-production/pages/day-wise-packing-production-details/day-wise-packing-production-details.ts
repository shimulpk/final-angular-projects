import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PackingPlanResponse } from '../../../packing-plan/models/packing-plan-response';
import { DayWisePackingProductionResponse } from '../../models/day-wise-packing-production-response';
import { DayWisePackingProductionRequest } from '../../models/day-wise-packing-production-request';
import { PackingPlanService } from '../../../packing-plan/services/packing-plan.service';
import { DayWisePackingProductionService } from '../../services/day-wise-packing-production.service';

declare const bootstrap: any;

interface GroupedPackingProduction {
  date: string;
  totalPacked: number;
  totalCartons: number;
  totalReject: number;
  entryCount: number;
}

@Component({
  selector: 'app-day-wise-packing-production-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './day-wise-packing-production-details.html',
  styleUrl: './day-wise-packing-production-details.css',
})
export class DayWisePackingProductionDetails implements OnInit {

  packingPlanId!: number;

  packingPlan!: PackingPlanResponse;

  productions: DayWisePackingProductionResponse[] = [];

  groupedProductions: GroupedPackingProduction[] = [];

  loading = false;

  // ===== Edit Modal State =====

  editDate = '';

  editEntries: DayWisePackingProductionResponse[] = [];

  editSaving: { [id: number]: boolean } = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private packingPlanService: PackingPlanService,
    private productionService: DayWisePackingProductionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.packingPlanId = +id;
        this.loadPackingPlan();
        this.loadHistory();
      }
    });
  }

  private loadPackingPlan(): void {

    this.loading = true;

    this.packingPlanService.getById(this.packingPlanId).subscribe({
      next: (response) => {
        this.packingPlan = response;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  private loadHistory(): void {

    this.productionService.getByPackingPlan(this.packingPlanId).subscribe({
      next: (response) => {
        this.productions = response;
        this.groupProductions();
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err),
    });
  }

  // =====================================
  // Silent Refresh 
  // =====================================

  refreshData(): void {

    this.packingPlanService.getById(this.packingPlanId).subscribe({
      next: (response) => {
        this.packingPlan = response;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err),
    });

    this.productionService.getByPackingPlan(this.packingPlanId).subscribe({
      next: (response) => {
        this.productions = response;
        this.groupProductions();

        this.editEntries = this.productions.filter(
          (p) => p.date === this.editDate
        );

        this.cdr.detectChanges();
      },
      error: (err) => console.error(err),
    });
  }

  // =====================================
  // Group By Date
  // =====================================

  groupProductions(): void {
    const map = new Map<string, GroupedPackingProduction>();

    for (const row of this.productions) {
      const existing = map.get(row.date);

      if (existing) {
        existing.totalPacked += row.todayPackedQty;
        existing.totalCartons += row.todayPackedCartons;
        existing.totalReject += row.todayRejectQty;
        existing.entryCount += 1;
      } else {
        map.set(row.date, {
          date: row.date,
          totalPacked: row.todayPackedQty,
          totalCartons: row.todayPackedCartons,
          totalReject: row.todayRejectQty,
          entryCount: 1,
        });
      }
    }

    this.groupedProductions = Array.from(map.values())
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  // =====================================
  // Edit Modal
  // =====================================

  openEditModal(date: string): void {
    this.editDate = date;

    this.editEntries = this.productions.filter((p) => p.date === date);

    const modalEl = document.getElementById('editPackingProductionModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  saveEntry(entry: DayWisePackingProductionResponse): void {

    this.editSaving[entry.id] = true;

    const request: DayWisePackingProductionRequest = {
      packingPlanId: entry.packingPlanId,
      date: entry.date,
      todayPackedQty: entry.todayPackedQty,
      todayRejectQty: entry.todayRejectQty,
    };

    this.productionService.update(entry.id, request).subscribe({
      next: () => {
        this.editSaving[entry.id] = false;
        this.refreshData();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.editSaving[entry.id] = false;
      },
    });
  }

  deleteEntry(entry: DayWisePackingProductionResponse): void {

    if (!confirm('Are you sure you want to delete this entry?')) return;

    this.productionService.delete(entry.id).subscribe({
      next: () => {
        this.refreshData();
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err),
    });
  }

  back(): void {
    this.router.navigate(['/day-wise-packing-productions']);
  }
}