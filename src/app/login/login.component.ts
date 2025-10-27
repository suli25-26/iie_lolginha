import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms'
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm: any;

  constructor(private build: FormBuilder) {}

  ngOnInit() {
    this.loginForm = this.build.group({
      username: [''],
      password: ['']
    });
  }
}
