import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';

import { DashboardReportResponse } from '../models/dashboard-report-response';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private readonly apiUrl =
    `${environment.apiUrl}/reports`;

  constructor(

    private http: HttpClient

  ) { }

  // ===================================
  // Dashboard Report
  // ===================================

  getDashboardReport():
    Observable<DashboardReportResponse> {

    return this.http.get<DashboardReportResponse>(
      `${this.apiUrl}/dashboard`
    );

  }

}