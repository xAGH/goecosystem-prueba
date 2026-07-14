import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-patient-form',
  imports: [RouterLink],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.scss',
})
export class PatientForm {
  private readonly route = inject(ActivatedRoute);

  readonly isEdit = computed(() => !!this.route.snapshot.paramMap.get('id'));
}
