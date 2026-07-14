import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NotificationService } from '../../../../core/services/notification-service';
import { EstadoPaciente, Patient } from '../../models/patient';
import { PatientService } from '../../services/patient-service';

@Component({
  selector: 'app-patient-list',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './patient-list.html',
  styleUrl: './patient-list.scss',
})
export class PatientList implements OnInit {
  private readonly patientService = inject(PatientService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly notification = inject(NotificationService);
  private readonly fb = inject(FormBuilder);

  readonly patients = signal<Patient[]>([]);
  readonly total = signal(0);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly deletingId = signal<number | null>(null);

  readonly pageSize = 20;
  readonly page = signal(1);
  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize)));

  readonly estadoOptions = [
    { value: '', label: 'Todos los estados' },
    { value: 'PENDIENTE', label: 'Pendiente' },
    { value: 'EN_ATENCION', label: 'En atención' },
    { value: 'ATENDIDO', label: 'Atendido' },
  ];

  readonly prioridadOptions = [
    { value: '', label: 'Todas las prioridades' },
    { value: 'ALTA', label: 'Alta' },
    { value: 'MEDIA', label: 'Media' },
    { value: 'BAJA', label: 'Baja' },
  ];

  private readonly estadoLabels: Record<EstadoPaciente, string> = {
    PENDIENTE: 'Pendiente',
    EN_ATENCION: 'En atención',
    ATENDIDO: 'Atendido',
  };

  estadoLabel(estado: EstadoPaciente): string {
    return this.estadoLabels[estado];
  }

  readonly filters = this.fb.nonNullable.group({
    nombre: [''],
    estado: [''],
    prioridad: [''],
  });

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    this.filters.setValue({
      nombre: params.get('nombre') ?? '',
      estado: params.get('estado') ?? '',
      prioridad: params.get('prioridad') ?? '',
    });
    this.page.set(Number(params.get('page')) || 1);

    this.load();
  }

  applyFilters(): void {
    const { nombre, estado, prioridad } = this.filters.getRawValue();
    this.page.set(1);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        nombre: nombre || null,
        estado: estado || null,
        prioridad: prioridad || null,
        page: null,
      },
      queryParamsHandling: 'merge',
    });
    this.load();
  }

  clearFilters(): void {
    this.filters.setValue({ nombre: '', estado: '', prioridad: '' });
    this.page.set(1);
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
    this.load();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages() || page === this.page()) return;

    this.page.set(page);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge',
    });
    this.load();
  }

  onDelete(patient: Patient): void {
    const confirmed = confirm(
      `¿Eliminar al paciente ${patient.nombreCompleto}? Esta acción no se puede deshacer.`,
    );
    if (!confirmed) return;

    this.deletingId.set(patient.id);
    this.patientService.delete(patient.id).subscribe({
      next: () => {
        this.notification.success('Paciente eliminado correctamente.');
        this.deletingId.set(null);
        this.load();
      },
      error: () => {
        this.deletingId.set(null);
        this.notification.error('No se pudo eliminar el paciente.');
      },
    });
  }

  private load(): void {
    const { nombre, estado, prioridad } = this.filters.getRawValue();

    this.loading.set(true);
    this.error.set(false);

    this.patientService
      .list({
        nombre: nombre || undefined,
        estado: estado || undefined,
        prioridad: prioridad || undefined,
        page: this.page(),
        limit: this.pageSize,
      })
      .subscribe({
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
}
