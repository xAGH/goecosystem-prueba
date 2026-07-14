import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NotificationService } from '../../../../core/services/notification-service';
import { Patient } from '../../models/patient';
import { PatientService } from '../../services/patient-service';

const TIPO_DOCUMENTO_LABELS: Record<string, string> = {
  CC: 'Cédula de ciudadanía',
  TI: 'Tarjeta de identidad',
  CE: 'Cédula de extranjería',
  PA: 'Pasaporte',
};

const GENERO_LABELS: Record<string, string> = {
  MASCULINO: 'Masculino',
  FEMENINO: 'Femenino',
  OTRO: 'Otro',
  PREFIERE_NO_INFORMAR: 'Prefiere no informar',
};

const PRIORIDAD_LABELS: Record<string, string> = {
  ALTA: 'Alta',
  MEDIA: 'Media',
  BAJA: 'Baja',
};

const ESTADO_LABELS: Record<string, string> = {
  PENDIENTE: 'Pendiente',
  EN_ATENCION: 'En atención',
  ATENDIDO: 'Atendido',
};

@Component({
  selector: 'app-patient-detail',
  imports: [RouterLink, DatePipe],
  templateUrl: './patient-detail.html',
  styleUrl: './patient-detail.scss',
})
export class PatientDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly patientService = inject(PatientService);
  private readonly notification = inject(NotificationService);

  private readonly patientId = Number(this.route.snapshot.paramMap.get('id'));

  readonly patient = signal<Patient | null>(null);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly deleting = signal(false);

  ngOnInit(): void {
    this.patientService.getById(this.patientId).subscribe({
      next: (patient) => {
        this.patient.set(patient);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
        this.notification.error('No se pudo cargar el paciente solicitado.');
      },
    });
  }

  label(map: Record<string, string>, value: string | undefined): string {
    return value ? (map[value] ?? value) : '—';
  }

  tipoDocumentoLabel(value: string): string {
    return this.label(TIPO_DOCUMENTO_LABELS, value);
  }

  generoLabel(value: string): string {
    return this.label(GENERO_LABELS, value);
  }

  prioridadLabel(value: string): string {
    return this.label(PRIORIDAD_LABELS, value);
  }

  estadoLabel(value: string): string {
    return this.label(ESTADO_LABELS, value);
  }

  onDelete(): void {
    const patient = this.patient();
    if (!patient) return;

    const confirmed = confirm(
      `¿Eliminar al paciente ${patient.nombreCompleto}? Esta acción no se puede deshacer.`,
    );
    if (!confirmed) return;

    this.deleting.set(true);
    this.patientService.delete(patient.id).subscribe({
      next: () => {
        this.notification.success('Paciente eliminado correctamente.');
        this.router.navigate(['/patients']);
      },
      error: () => {
        this.deleting.set(false);
        this.notification.error('No se pudo eliminar el paciente.');
      },
    });
  }
}
