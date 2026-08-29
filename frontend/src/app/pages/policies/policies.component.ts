import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [RouterLink, HeaderComponent],
  templateUrl: './policies.component.html',
  styleUrl: './policies.component.css'
})
export class PoliciesComponent {
  protected readonly auth = inject(AuthService);
}
