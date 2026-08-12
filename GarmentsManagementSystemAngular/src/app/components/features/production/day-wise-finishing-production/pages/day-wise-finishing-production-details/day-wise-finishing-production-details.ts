import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FinishingPlanResponse } from '../../../finishing-plan/models/finishing-plan-response';
import { DayWiseFinishingProductionResponse } from '../../models/day-wise-finishing-production-response';
import { DayWiseFinishingProductionRequest } from '../../models/day-wise-finishing-production-request';
import { FinishingPlanService } from '../../../finishing-plan/services/finishing-plan.service';
import { DayWiseFinishingProductionService } from '../../services/day-wise-finishing-production.service';

declare const bootstrap: any;

interface GroupedFinishingProduction {
  date: string;
  totalPass: number;
  totalReject: number;
  entryCount: number;
  remarks: string;
}

@Component({
  selector: 'app-day-wise-finishing-production-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './day-wise-finishing-production-details.html',
  styleUrl: './day-wise-finishing-production-details.css',
})
export class DayWiseFinishingProductionDetails implements OnInit {

  plan?: FinishingPlanResponse;

  productions: DayWiseFinishingProductionResponse[] = [];

  groupedProductions: GroupedFinishingProduction[] = [];

  loading = false;

  id = 0;

  // ===== Edit Modal State =====

  editDate = '';

  editEntries: DayWiseFinishingProductionResponse[] = [];

  editSaving: { [id: number]: boolean } = {};

  constructor(
    private route: ActivatedRoute,
    private finishingPlanService: FinishingPlanService,
    private productionService: DayWiseFinishingProductionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadData();
  }

  loadData(): void {

    this.loading = true;

    this.finishingPlanService.getById(this.id).subscribe({
      next: (res) => {
        this.plan = res;
        this.cdr.markForCheck();
      },
      error: (err) => console.error(err),
    });

    this.productionService.getByFinishingPlan(this.id).subscribe({
      next: (res) => {
        this.productions = res;
        this.groupProductions();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  
  // Silent Refresh 
  

  refreshProductions(): void {

    this.finishingPlanService.getById(this.id).subscribe({
      next: (res) => {
        this.plan = res;
        this.cdr.markForCheck();
      },
      error: (err) => console.error(err),
    });

    this.productionService.getByFinishingPlan(this.id).subscribe({
      next: (res) => {
        this.productions = res;
        this.groupProductions();

        this.editEntries = this.productions.filter(
          (p) => p.date === this.editDate
        );

        this.cdr.markForCheck();
      },
      error: (err) => console.error(err),
    });
  }

  
  // Group By Date
  

  groupProductions(): void {
    const map = new Map<string, GroupedFinishingProduction>();

    for (const row of this.productions) {
      const existing = map.get(row.date);

      if (existing) {
        existing.totalPass += row.passQty;
        existing.totalReject += row.rejectQty;
        existing.entryCount += 1;
        existing.remarks = '';
      } else {
        map.set(row.date, {
          date: row.date,
          totalPass: row.passQty,
          totalReject: row.rejectQty,
          entryCount: 1,
          remarks: row.remarks,
        });
      }
    }

    this.groupedProductions = Array.from(map.values())
      .sort((a, b) => a.date.localeCompare(b.date));
  }

 
  // Edit Modal
  

  openEditModal(date: string): void {
    this.editDate = date;

    this.editEntries = this.productions.filter(
      (p) => p.date === date
    );

    const modalEl = document.getElementById('editFinishingProductionModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  saveEntry(entry: DayWiseFinishingProductionResponse): void {

    this.editSaving[entry.id] = true;

    const request: DayWiseFinishingProductionRequest = {
      finishingPlanId: entry.finishingPlanId,
      date: entry.date,
      passQty: entry.passQty,
      rejectQty: entry.rejectQty,
      remarks: entry.remarks,
    };

    this.productionService.update(entry.id, request).subscribe({
      next: () => {
        this.editSaving[entry.id] = false;
        this.refreshProductions();
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.editSaving[entry.id] = false;
      },
    });
  }

  deleteEntry(entry: DayWiseFinishingProductionResponse): void {

    if (!confirm('Are you sure you want to delete this entry?')) return;

    this.productionService.delete(entry.id).subscribe({
      next: () => {
        this.refreshProductions();
        this.cdr.markForCheck();
      },
      error: (err) => console.error(err),
    });
  }

  getTotalPass(): number {
    return this.productions.reduce((sum, item) => sum + item.passQty, 0);
  }

  getTotalReject(): number {
    return this.productions.reduce((sum, item) => sum + item.rejectQty, 0);
  }

  getAchievementPercentage(): number {
    if (!this.plan || !this.plan.targetQty) {
      return 0;
    }
    return (this.getTotalPass() / this.plan.targetQty) * 100;
  }
}