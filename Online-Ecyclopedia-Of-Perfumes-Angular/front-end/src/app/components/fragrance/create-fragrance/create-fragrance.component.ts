import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-fragrance',
  templateUrl: './create-fragrance.component.html',
  styleUrls: ['./create-fragrance.component.css']
})
export class CreateFragranceComponent implements OnInit {
  form;
  image: '../../../../assets/images/create-edit-background.png';
  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.form = this.fb.group({ // group група от много полета form отива в <form> html
      // какво има в полето и валидатори required, че е зад. полето във втори масив, защото иначе 3-я аргумент е асинхронен валидатор
      name: ['', [Validators.required, Validators.pattern(/^[A-Z][\s\S]{2,15}$/)]], // отива в formControlName на input fullName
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
  }

  createFragrance() {
    console.log(this.form); // към това bind-ме w <form> html
  }

  get f() {
    return this.form.controls;
  }

  get invalid() {
    return this.form.invalid;
  }
}
