import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NotificationService } from '../../../../core/services/notification-service';
import { Patient } from '../../models/patient';
import { PatientService } from '../../services/patient-service';

@Component({
  selector: 'app-patient-list',
  imports: [RouterLink],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.scss',
})
export class PatientList implements OnInit {
  private readonly patientService = inject(PatientService);
  private readonly route = inject(ActivatedRoute);
  private readonly notification = inject(NotificationService);

  readonly patients = signal<Patient[]>([]);
  readonly total = signal(0);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly filterLabel = signal<string>('Todos');

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    const nombre = params.get('nombre') ?? undefined;
    const estado = params.get('estado') ?? undefined;
    const prioridad = params.get('prioridad') ?? undefined;

    this.filterLabel.set(this.buildFilterLabel(estado, prioridad));

    this.patientService.list({ nombre, estado, prioridad }).subscribe({
      next: (page) => {
        this.patients.set(page.data);
        this.total.set(page.total);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
        this.notification.error('No se pudo cargar el listado de pacientes.', 'Error de conexión');
      },
    });
  }

  private buildFilterLabel(estado?: string, prioridad?: string): string {
    if (prioridad === 'ALTA') return 'Alta prioridad';
    if (prioridad === 'MEDIA') return 'Media prioridad';
    if (prioridad === 'BAJA') return 'Baja prioridad';
    const labels: Record<string, string> = {
      PENDIENTE: 'Pendientes',
      EN_ATENCION: 'En atención',
      ATENDIDO: 'Atendidos',
    };
    return estado ? (labels[estado] ?? estado) : 'Todos';
  }
}
