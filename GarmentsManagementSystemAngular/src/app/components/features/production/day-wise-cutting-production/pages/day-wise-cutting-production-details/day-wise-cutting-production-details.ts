import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CuttingPlanResponse } from '../../../cutting-plan/models/cutting-plan-response';
import { CuttingPlanProgressResponse } from '../../models/cutting-plan-progress-response';
import { DayWiseCuttingProductionResponse } from '../../models/day-wise-cutting-production-response';
import { DayWiseCuttingHistoryDetailsResponse } from '../../models/day-wise-cutting-history-details-response';
import { DayWiseCuttingProductionService } from '../../services/day-wise-cutting-production.service';

declare const bootstrap: any;

interface GroupedProduction {
  date: string;
  totalCut: number;
  totalReject: number;
  entryCount: number;
}

@Component({
  selector: 'app-day-wise-cutting-production-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './day-wise-cutting-production-details.html',
  styleUrl: './day-wise-cutting-production-details.css',
})
export class DayWiseCuttingProductionDetails implements OnInit {

  cuttingPlanId!: number;

  plan?: CuttingPlanResponse;

  progress?: CuttingPlanProgressResponse;

  productions: DayWiseCuttingProductionResponse[] = [];

  groupedProductions: GroupedProduction[] = [];

  loading = false;

  // ===== Edit Modal State =====

  editDate = '';

  editEntries: DayWiseCuttingHistoryDetailsResponse[] = [];

  editLoading = false;

  editSaving: { [id: number]: boolean } = {};

  constructor(
    private service: DayWiseCuttingProductionService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.cuttingPlanId = +id;
      this.loadData();
    }
  }


  // Load All Data
 

  loadData(): void {
    this.loading = true;
    this.loadCuttingPlan();
    this.loadProgress();
    this.loadProductionHistory();
    this.cdr.markForCheck();
  }

  
  // Load Cutting Plan
 

  loadCuttingPlan(): void {
    this.service.getCuttingPlanById(this.cuttingPlanId).subscribe({
      next: (response) => {
        this.plan = response;
        this.cdr.markForCheck();
      },
      error: (error) => console.error(error),
    });
  }

 
  // Load Progress


  loadProgress(): void {
    this.service.getProgress(this.cuttingPlanId).subscribe({
      next: (response) => {
        this.progress = response;
        this.cdr.markForCheck();
      },
      error: (error) => console.error(error),
    });
  }

 
  // Load Production History
 

  loadProductionHistory(): void {
    this.service.getByCuttingPlan(this.cuttingPlanId).subscribe({
      next: (response) => {
        this.productions = response;
        this.groupProductions();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error(error);
        this.loading = false;
      },
    });
  }

 
  // Group By Date (একই তারিখের entry গুলো sum)
 

  groupProductions(): void {
    const map = new Map<string, GroupedProduction>();

    for (const row of this.productions) {
      const existing = map.get(row.date);

      if (existing) {
        existing.totalCut += row.actualCutPieces;
        existing.totalReject += row.rejectPieces;
        existing.entryCount += 1;
      } else {
        map.set(row.date, {
          date: row.date,
          totalCut: row.actualCutPieces,
          totalReject: row.rejectPieces,
          entryCount: 1,
        });
      }
    }

    this.groupedProductions = Array.from(map.values())
      .sort((a, b) => a.date.localeCompare(b.date));
  }

 
  // Open Edit Modal 
 

  openEditModal(date: string): void {
    this.editDate = date;
    this.editLoading = true;
    this.editEntries = [];

    this.service.getHistoryDetails(this.cuttingPlanId, date).subscribe({
      next: (response) => {
        this.editEntries = response;
        this.editLoading = false;
        this.cdr.markForCheck();

        const modalEl = document.getElementById('editProductionModal');
        if (modalEl) {
          const modal = new bootstrap.Modal(modalEl);
          modal.show();
        }
      },
      error: (error) => {
        console.error(error);
        this.editLoading = false;
      },
    });
  }

  
  // Save Single Entry
  

  saveEntry(entry: DayWiseCuttingHistoryDetailsResponse): void {
    this.editSaving[entry.id] = true;

    this.service.update(entry.id, {
      actualCutPieces: entry.actualCutPieces,
      rejectPieces: entry.rejectPieces,
    }).subscribe({
      next: () => {
        this.editSaving[entry.id] = false;
        this.loadProductionHistory();
        this.loadProgress();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error(error);
        this.editSaving[entry.id] = false;
      },
    });
  }

 
  // Delete Single Entry
  

  deleteEntry(entry: DayWiseCuttingHistoryDetailsResponse): void {
    if (!confirm('Are you sure you want to delete this entry?')) return;

    this.service.delete(entry.id).subscribe({
      next: () => {
        this.editEntries = this.editEntries.filter((e) => e.id !== entry.id);
        this.loadProductionHistory();
        this.loadProgress();
        this.cdr.markForCheck();
      },
      error: (error) => console.error(error),
    });
  }

  
  // Back
 

  back(): void {
    this.router.navigate(['/cutting-production']);
  }
}