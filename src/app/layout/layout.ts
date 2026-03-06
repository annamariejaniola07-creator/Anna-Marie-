import { Component } from '@angular/core';
import { Topbar } from './topbar/topbar';
import { Sidebar } from './sidebar/sidebar';
import { Content } from './content/content';

@Component({
  selector: 'app-layout',
  imports: [Topbar,Sidebar,Content],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {}
