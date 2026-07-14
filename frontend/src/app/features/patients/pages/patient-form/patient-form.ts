import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NotificationService } from '../../../../core/services/notification-service';
import { Eps, PatientPayload } from '../../models/patient';
import { EpsService } from '../../services/eps-service';
import { PatientService } from '../../services/patient-service';

interface Option {
  value: string;
  label: string;
}

const TIPO_DOCUMENTO_OPTIONS: Option[] = [
  { value: 'CC', label: 'Cédula de ciudadanía' },
  { value: 'TI', label: 'Tarjeta de identidad' },
  { value: 'CE', label: 'Cédula de extranjería' },
  { value: 'PA', label: 'Pasaporte' },
];

const GENERO_OPTIONS: Option[] = [
  { value: 'MASCULINO', label: 'Masculino' },
  { value: 'FEMENINO', label: 'Femenino' },
  { value: 'OTRO', label: 'Otro' },
  { value: 'PREFIERE_NO_INFORMAR', label: 'Prefiere no informar' },
];

const PRIORIDAD_OPTIONS: Option[] = [
  { value: 'ALTA', label: 'Alta' },
  { value: 'MEDIA', label: 'Media' },
  { value: 'BAJA', label: 'Baja' },
];

const ESTADO_OPTIONS: Option[] = [
  { value: 'PENDIENTE', label: 'Pendiente' },
  { value: 'EN_ATENCION', label: 'En atención' },
  { value: 'ATENDIDO', label: 'Atendido' },
];

@Component({
  selector: 'app-patient-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.scss',
})
export class PatientForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly patientService = inject(PatientService);
  private readonly epsService = inject(EpsService);
  private readonly notification = inject(NotificationService);

  readonly tipoDocumentoOptions = TIPO_DOCUMENTO_OPTIONS;
  readonly generoOptions = GENERO_OPTIONS;
  readonly prioridadOptions = PRIORIDAD_OPTIONS;
  readonly estadoOptions = ESTADO_OPTIONS;

  readonly epsList = signal<Eps[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);

  private readonly patientId = this.route.snapshot.paramMap.get('id');
  readonly isEdit = computed(() => !!this.patientId);

  readonly form = this.fb.nonNullable.group({
    tipoDocumento: ['CC', Validators.required],
    documento: ['', [Validators.required, Validators.maxLength(20)]],
    nombreCompleto: ['', [Validators.required, Validators.maxLength(150)]],
    fechaNacimiento: ['', Validators.required],
    genero: ['MASCULINO', Validators.required],
    telefono: ['', [Validators.required, Validators.maxLength(20)]],
    correo: ['', [Validators.email, Validators.maxLength(150)]],
    epsCodigo: ['', Validators.required],
    ciudad: ['', Validators.maxLength(80)],
    prioridad: ['MEDIA', Validators.required],
    estado: ['PENDIENTE', Validators.required],
  });

  ngOnInit(): void {
    this.epsService.list().subscribe({
      next: (eps) => this.epsList.set(eps),
      error: () => this.notification.error('No se pudo cargar el catálogo de EPS.'),
    });

    if (this.patientId) {
      this.loading.set(true);
      this.patientService.getById(Number(this.patientId)).subscribe({
        next: (patient) => {
          this.form.patchValue({
            tipoDocumento: patient.tipoDocumento,
            documento: patient.documento,
            nombreCompleto: patient.nombreCompleto,
            fechaNacimiento: patient.fechaNacimiento,
            genero: patient.genero,
            telefono: patient.telefono,
            correo: patient.correo ?? '',
            epsCodigo: patient.epsCodigo,
            ciudad: patient.ciudad ?? '',
            prioridad: patient.prioridad,
            estado: patient.estado,
          });
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.notification.error('No se pudo cargar el paciente a editar.');
          this.router.navigate(['/patients']);
        },
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notification.warning('Revisa los campos marcados antes de continuar.');
      return;
    }

    const raw = this.form.getRawValue();
    const payload: PatientPayload = {
      ...raw,
      correo: raw.correo?.trim() ? raw.correo.trim() : null,
      ciudad: raw.ciudad?.trim() ? raw.ciudad.trim() : null,
    } as PatientPayload;

    this.saving.set(true);

    const request$ = this.isEdit()
      ? this.patientService.update(Number(this.patientId), payload)
      : this.patientService.create(payload);

    request$.subscribe({
      next: (patient) => {
        this.saving.set(false);
        this.notification.success(
          this.isEdit() ? 'Paciente actualizado correctamente.' : 'Paciente creado correctamente.',
        );
        this.router.navigate(['/patients', patient.id]);
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        const message = err.error?.error?.message ?? 'No se pudo guardar el paciente.';
        this.notification.error(message);
      },
    });
  }
}
