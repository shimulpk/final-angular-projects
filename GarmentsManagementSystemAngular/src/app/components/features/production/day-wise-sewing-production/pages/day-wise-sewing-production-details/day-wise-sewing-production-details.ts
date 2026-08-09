import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { SewingPlanResponse } from '../../../sewing-plan/models/sewing-plan-response';
import { DayWiseSewingProductionResponse } from '../../models/day-wise-sewing-production-response';
import { DayWiseSewingProductionRequest } from '../../models/day-wise-sewing-production-request';
import { SewingPlanService } from '../../../sewing-plan/services/sewing-plan.service';
import { DayWiseSewingProductionService } from '../../services/day-wise-sewing-production.service';

declare const bootstrap: any;

interface GroupedSewingProduction {
  date: string;
  productionLineId: number;
  lineId: string;
  totalAchieved: number;
  totalReject: number;
  entryCount: number;
}

@Component({
  selector: 'app-day-wise-sewing-production-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './day-wise-sewing-production-details.html',
  styleUrl: './day-wise-sewing-production-details.css',
})
export class DayWiseSewingProductionDetails implements OnInit {

  plan?: SewingPlanResponse;

  productions: DayWiseSewingProductionResponse[] = [];

  groupedProductions: GroupedSewingProduction[] = [];

  loading = false;

  id = 0;

  // ===== Edit Modal State =====

  editDate = '';

  editLineId = '';

  editEntries: DayWiseSewingProductionResponse[] = [];

  editSaving: { [id: number]: boolean } = {};

  editProductionLineId = 0;

  constructor(
    private route: ActivatedRoute,
    private sewingPlanService: SewingPlanService,
    private productionService: DayWiseSewingProductionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadData();
  }

  loadData(): void {

    this.loading = true;

    this.sewingPlanService.getById(this.id).subscribe({
      next: (res) => {
        this.plan = res;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('PLAN ERROR', err);
        this.loading = false;
        this.cdr.markForCheck();
      },
    });

    this.productionService.getBySewingPlan(this.id).subscribe({
      next: (res) => {
        this.productions = res;
        this.groupProductions();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('PRODUCTION ERROR', err);
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }


  // =====================================
// Silent Refresh (loading toggle করে না, তাই modal খোলা অবস্থায়ও safe)
// =====================================

refreshProductions(): void {

  this.sewingPlanService.getById(this.id).subscribe({
    next: (res) => {
      this.plan = res;
      this.cdr.markForCheck();
    },
    error: (err) => console.error('PLAN ERROR', err),
  });

  this.productionService.getBySewingPlan(this.id).subscribe({
    next: (res) => {
      this.productions = res;
      this.groupProductions();

      // মডাল খোলা থাকলে তার ভেতরের লিস্টও fresh data দিয়ে update করে দিন
      this.editEntries = this.productions.filter(
        (p) =>
          p.date === this.editDate &&
          p.productionLineId === this.editProductionLineId
      );

      this.cdr.markForCheck();
    },
    error: (err) => console.error('PRODUCTION ERROR', err),
  });

}

 
  // Group By Date + Production Line


  groupProductions(): void {
    const map = new Map<string, GroupedSewingProduction>();

    for (const row of this.productions) {
      const key = row.date + '-' + row.productionLineId;
      const existing = map.get(key);

      if (existing) {
        existing.totalAchieved += row.achievedQuantity;
        existing.totalReject += row.rejectionQty;
        existing.entryCount += 1;
      } else {
        map.set(key, {
          date: row.date,
          productionLineId: row.productionLineId,
          lineId: row.lineId,
          totalAchieved: row.achievedQuantity,
          totalReject: row.rejectionQty,
          entryCount: 1,
        });
      }
    }

    this.groupedProductions = Array.from(map.values())
      .sort((a, b) =>
        a.date.localeCompare(b.date) || a.lineId.localeCompare(b.lineId)
      );
  }

  
  // Open Edit Modal ( date + line entry)
 

  openEditModal(date: string, productionLineId: number, lineId: string): void {
  this.editDate = date;
  this.editLineId = lineId;
  this.editProductionLineId = productionLineId;

  this.editEntries = this.productions.filter(
    (p) => p.date === date && p.productionLineId === productionLineId
  );

  const modalEl = document.getElementById('editSewingProductionModal');
  if (modalEl) {
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}

 
  // Save Single Entry
  

  saveEntry(entry: DayWiseSewingProductionResponse): void {

  this.editSaving[entry.id] = true;

  const request: DayWiseSewingProductionRequest = {
    sewingPlanId: entry.sewingPlanId,
    productionLineId: entry.productionLineId,
    date: entry.date,
    achievedQuantity: entry.achievedQuantity,
    rejectionQty: entry.rejectionQty,
  };

  this.productionService.update(entry.id, request).subscribe({
    next: () => {
      this.editSaving[entry.id] = false;
      this.refreshProductions();   // Silent Refresh
      this.cdr.markForCheck();
    },
    error: (err) => {
      console.error(err);
      this.editSaving[entry.id] = false;
    },
  });
}

 
  // Delete Single Entry
 

 deleteEntry(entry: DayWiseSewingProductionResponse): void {

  if (!confirm('Are you sure you want to delete this entry?')) return;

  this.productionService.delete(entry.id).subscribe({
    next: () => {
      this.refreshProductions();   // Silent Refresh
      this.cdr.markForCheck();
    },
    error: (err) => console.error(err),
  });
}

  getTotalAchieved(): number {
    return this.productions.reduce((sum, item) => sum + item.achievedQuantity, 0);
  }

  getTotalReject(): number {
    return this.productions.reduce((sum, item) => sum + item.rejectionQty, 0);
  }

  getAchievementPercentage(): number {
    if (!this.plan || this.plan.inputReceivedQty === 0) {
      return 0;
    }
    return (this.getTotalAchieved() / this.plan.inputReceivedQty) * 100;
  }
}