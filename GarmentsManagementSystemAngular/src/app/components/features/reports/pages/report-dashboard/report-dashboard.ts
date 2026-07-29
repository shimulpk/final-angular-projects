import { CommonModule } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DashboardReportResponse } from '../../models/dashboard-report-response';
import { ReportService } from '../../services/report.service';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-report-dashboard',
    standalone: true,
  imports: [ CommonModule],
  templateUrl: './report-dashboard.html',
  styleUrl: './report-dashboard.css',
})
export class ReportDashboard implements OnInit, AfterViewInit {

  report!: DashboardReportResponse;

  loading = false;

  // 1st Install chart.js 
  // npm install chart.js

  productionChart?: Chart;

  // new add
  moduleChart?: Chart;

  constructor(

    private reportService: ReportService,

    private cdr: ChangeDetectorRef

  ) { }

  ngOnInit(): void {

    this.loadDashboardReport();

  }

  ngAfterViewInit(): void {

    // Chart will be created after data loads

  }

  // ===================================
  // Load Dashboard Report
  // ===================================

 private loadDashboardReport(): void {

  this.loading = true;

  this.reportService
    .getDashboardReport()
    .subscribe({

      next: (response: DashboardReportResponse) => {

        this.report = response;

        this.loading = false;

        this.cdr.detectChanges();

        setTimeout(() => {

          this.createProductionChart();

          this.createModuleChart();

        }, 300);

      },

      error: (error) => {

        console.error(error);

        this.loading = false;

      }

    });

}



  // ===================================
  // Production Pie Chart
  // ===================================

  private createProductionChart(): void {

  if (!this.report) {

    return;

  }

  const canvas =
    document.getElementById(
      'productionChart'
    ) as HTMLCanvasElement;

  if (!canvas) {

    return;

  }

  if (this.productionChart) {

    this.productionChart.destroy();

  }

  this.productionChart = new Chart(

    canvas,

    {

      type: 'pie',

      data: {

        labels: [

          'Cutting',

          'Sewing',

          'Finishing',

          'Packing'

        ],

        datasets: [

          {

            data: [

              this.report.totalCuttingProduction,

              this.report.totalSewingProduction,

              this.report.totalFinishingProduction,

              this.report.totalPackingProduction

            ],

            backgroundColor: [

              '#0d6efd',

              '#198754',

              '#ffc107',

              '#dc3545'

            ]

          }

        ]

      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

          legend: {

            position: 'bottom'

          }

        }

      }

    }

  );

}


 private createModuleChart(): void {

  if (!this.report) {

    return;

  }

  const canvas =
    document.getElementById(
      'moduleChart'
    ) as HTMLCanvasElement;

  if (!canvas) {

    return;

  }

  if (this.moduleChart) {

    this.moduleChart.destroy();

  }

  this.moduleChart = new Chart(

    canvas,

    {

      type: 'bar',

      data: {

        labels: [

          'Buyer',

          'Style',

          'Order',

          'Vendor',

          'PO',

          'Item',

          'GRN',

          'Issue',

          'Packing',

          'Shipment'

        ],

        datasets: [

          {

            label: 'Total',

            data: [

              this.report.totalBuyers,

              this.report.totalStyles,

              this.report.totalOrders,

              this.report.totalVendors,

              this.report.totalPurchaseOrders,

              this.report.totalItems,

              this.report.totalGrns,

              this.report.totalMaterialIssues,

              this.report.totalPackingPlans,

              this.report.totalShipments

            ],

            backgroundColor: [

              '#0d6efd',

              '#6610f2',

              '#198754',

              '#fd7e14',

              '#20c997',

              '#dc3545',

              '#6f42c1',

              '#0dcaf0',

              '#e91e63',

              '#343a40'

            ]

          }

        ]

      },

      options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

          legend: {

            display: false

          }

        },

        scales: {

          y: {

            beginAtZero: true

          }

        }

      }

    }

  );

}

}
