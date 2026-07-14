import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { NotificationService } from '../../../../core/services/notification-service';
import { DashboardMetricsDetail } from '../../models/dashboard';
import { DashboardService } from '../../services/dashboard-service';

interface MetricCard {
  id: string;
  getValue: (m: DashboardMetricsDetail) => number;
  label: string;
  accent: string;
  queryParams: Record<string, string>;
  urgent?: boolean;
}

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly notification = inject(NotificationService);

  readonly metrics = signal<DashboardMetricsDetail | null>(null);
  readonly loading = signal(true);
  readonly error = signal(false);

  readonly cards: MetricCard[] = [
    {
      id: 'total',
      getValue: (m) => m.totalPacientes,
      label: 'Total registrados',
      accent: '#3b82f6',
      queryParams: {},
    },
    {
      id: 'pendientes',
      getValue: (m) => m.porEstado.PENDIENTE,
      label: 'Pendientes',
      accent: '#f59e0b',
      queryParams: { estado: 'PENDIENTE' },
    },
    {
      id: 'en-atencion',
      getValue: (m) => m.porEstado.EN_ATENCION,
      label: 'En atención',
      accent: '#8b5cf6',
      queryParams: { estado: 'EN_ATENCION' },
    },
    {
      id: 'atendidos',
      getValue: (m) => m.porEstado.ATENDIDO,
      label: 'Atendidos',
      accent: '#10b981',
      queryParams: { estado: 'ATENDIDO' },
    },
    {
      id: 'alta-prioridad',
      getValue: (m) => m.porPrioridad.ALTA,
      label: 'Alta prioridad',
      accent: '#ef4444',
      queryParams: { prioridad: 'ALTA' },
      urgent: true,
    },
  ];

  count(card: MetricCard): number | null {
    const m = this.metrics();
    console.log(card);
    console.log(m);
    return m ? card.getValue(m) : null;
  }

  ngOnInit(): void {
    this.dashboardService
      .getMetrics()
      .pipe(map((res) => res.data))
      .subscribe({
        next: (data) => {
          this.metrics.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.error.set(true);
          this.notification.error('No se pudieron cargar los indicadores.', 'Error de conexión');
        },
      });
  }
}
