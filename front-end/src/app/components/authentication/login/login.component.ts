import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  form;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.form = this.fb.group({ // group група от много полета form отива в <form> html
      // какво има в полето и валидатори required, че е зад. полето във втори масив, защото иначе 3-я аргумент е асинхронен валидатор
      username: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9]+([a-zA-Z0-9](_|-| )[a-zA-Z0-9])*[a-zA-Z0-9]+$/)]], // отива в formControlName на input fullName
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]]
    });
  }

  login() {
    // console.log(this.form); // към това bind-ме w <form> html
    this.authService
      .login(this.form.value)
      .subscribe((data) => {
        localStorage.setItem('token', data['token']);
        localStorage.setItem('username', data['user']['username']);
        localStorage.setItem('roles', data['user']['roles']);
        this.toastr.success(data['message']);
        this.router.navigate(['/home']);
      });
  }

  get f() {
    return this.form.controls;
  }

  get invalid() {
    return this.form.invalid;
  }
}
