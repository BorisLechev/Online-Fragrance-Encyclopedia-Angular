import { Component, OnInit, OnDestroy } from '@angular/core';
import { Validators, FormBuilder, FormGroup, AbstractControl } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';

@Component({
  selector: 'app-edit-fragrance',
  templateUrl: './edit-fragrance.component.html',
  styleUrls: ['./edit-fragrance.component.scss']
})
export class EditFragranceComponent implements OnInit, OnDestroy {
  form: FormGroup;
  fragranceCategoryAromatic: string[] = ['Aromatic Aquatic', 'Aromatic Fougere', 'Aromatic Fruity', 'Aromatic Green', 'Aromatic Spicy'];
  fragranceCategoryChypre: string[] = ['Chypre Floral', 'Chypre Fruity'];
  fragranceCategoryCitrus: string[] = ['Citrus Aromatic', 'Citrus Gourmand'];
  fragranceCategoryFloral: string[] = ['Floral Aldehyde', 'Floral Aquatic', 'Floral Fruity', 'Floral Fruity Gourmand', 'Floral Green'];
  fragranceCategoryOriental: string[] = ['Oriental Floral', 'Oriental Fougere', 'Oriental Spicy', 'Oriental Vanilla', 'Oriental Woody'];
  fragranceCategoryWoody: string[] = ['Woody Aquatic', 'Woody Aromatic', 'Woody Chypre', 'Woody Floral Musk', 'Woody Spicy'];
  fragranceTypeArray: string[] = ['Eau de Parfum', 'Eau de Toilette', 'Eau de Cologne', 'Pour Homme', 'Parfum'];
  sexArray: string[] = ['Male', 'Female', 'Unisex', 'Other'];
  private editFragrance$: Subscription;

  constructor(
    private fb: FormBuilder,
    private fragranceService: FragranceService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.form = this.fb.group({ // group група от много полета form отива в <form> html
      // какво има в полето и валидатори required, че е зад. полето във втори масив, защото иначе 3-я аргумент е асинхронен валидатор
      name: ['', [Validators.required, Validators.pattern(/^[A-Z][\s\S]{2,30}$/)]], // отива в formControlName на input fullName
      fragranceType: ['', Validators.required],
      baseNotes: ['', [Validators.required, Validators.pattern(/(?:,\s+)|(['""].+['""])(?:,\s+)/)]],
      middleNotes: ['', [Validators.required, Validators.pattern(/(?:,\s+)|(['""].+['""])(?:,\s+)/)]],
      topNotes: ['', [Validators.required, Validators.pattern(/(?:,\s+)|(['""].+['""])(?:,\s+)/)]],
      sex: ['', Validators.required],
      fragranceCategory: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(1000)]],
      bottleSize: ['', [Validators.required, Validators.min(2), Validators.max(200)]],
      price: ['', [Validators.required, Validators.min(10), Validators.max(2000000)]],
      imageUrl: ['', [Validators.required, Validators.pattern(/(https:)([/|.|\w|\s|-])*\.(?:jpg|png)/)]]
    });

    this.fragranceService // да е попълнена edit формата
      .getDetails(this.route.snapshot.paramMap.get('id'))
      .subscribe((data) => {
        this.form.patchValue({ ...data['fragrance'] })
      });
  }

  editFragrance() {
    const formValue = this.form.value;
    const id = this.route.snapshot.paramMap.get('id');

    this.editFragrance$ = this.fragranceService
      .editFragrance(formValue, id)
      .subscribe((data) => {
        this.router.navigate(['/home']);
      });
  }

  get f() {
    return this.form.controls;
  }

  get invalid() {
    return this.form.invalid;
  }

  get name(): AbstractControl {
    return this.form.get('name');
  }

  ngOnDestroy() {
    if (this.editFragrance$) {
      this.editFragrance$.unsubscribe();
    }
  }
}
