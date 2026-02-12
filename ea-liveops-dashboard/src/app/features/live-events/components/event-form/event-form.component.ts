import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventApiService } from '../../services/event-api.service';
import { EventValidationService } from '../../services/event-validation.service';
import { ILiveEvent } from '../../models/live-events.models';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-event-form',
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.scss']
})
export class EventFormComponent implements OnInit {
  eventForm!: FormGroup;
  isEditing = false;
  eventId: string | null = null;
  existingEvents: ILiveEvent[] = [];
  validationErrors: string[] = [];
  validationWarnings: string[] = [];

  eventTypes = ['limited-time', 'seasonal', 'competitive', 'promotional', 'community'];
  rewardTypes = ['currency', 'item', 'cosmetic', 'xp-boost', 'loot-box'];
  gameOptions = [
    'EA SPORTS FC 26', 'Madden NFL 26', 'Battlefield 2042', 'Apex Legends',
    'The Sims 5', 'EA SPORTS College Football 26', 'Star Wars Jedi: Survivor', 'Need for Speed Unbound'
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private eventApi: EventApiService,
    private validationService: EventValidationService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.eventId = this.route.snapshot.params['id'];
    if (this.eventId) {
      this.isEditing = true;
      this.loadEvent(this.eventId);
    }
    this.eventApi.getEvents().subscribe(events => {
      this.existingEvents = events;
    });
  }

  get rewards(): FormArray {
    return this.eventForm.get('rewards') as FormArray;
  }

  addReward(): void {
    this.rewards.push(this.fb.group({
      tier: ['', Validators.required],
      itemName: ['', Validators.required],
      itemType: ['currency', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      probability: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      maxClaims: [null],
      cost: [0]
    }));
  }

  removeReward(index: number): void {
    this.rewards.removeAt(index);
  }

  validate(): void {
    const formValue = this.eventForm.value;
    const result = this.validationService.validateEvent(formValue, this.existingEvents);
    this.validationErrors = result.errors;
    this.validationWarnings = result.warnings;
  }

  onSubmit(): void {
    if (this.eventForm.invalid) return;

    this.validate();
    if (this.validationErrors.length > 0) return;

    const formValue = this.eventForm.value;
    if (this.isEditing && this.eventId) {
      this.eventApi.updateEvent(this.eventId, formValue).subscribe(() => {
        this.notificationService.success('Event updated successfully');
        this.router.navigate(['/events']);
      });
    } else {
      this.eventApi.createEvent(formValue).subscribe(() => {
        this.notificationService.success('Event created successfully');
        this.router.navigate(['/events']);
      });
    }
  }

  private initForm(): void {
    this.eventForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      type: ['limited-time', Validators.required],
      gameTitle: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      timezone: ['UTC'],
      priority: [0],
      maxParticipants: [null],
      tags: [''],
      rewards: this.fb.array([])
    });
  }

  private loadEvent(id: string): void {
    this.eventApi.getEventById(id).subscribe(event => {
      if (event) {
        this.eventForm.patchValue(event);
        event.rewards.forEach(reward => {
          this.rewards.push(this.fb.group(reward));
        });
      }
    });
  }
}
