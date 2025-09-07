import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';   // 👈 import this

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
  imports: [RouterLink]   // 👈 tell Angular this component uses routerLink
})
export class Header {}
