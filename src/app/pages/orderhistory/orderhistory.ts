import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Orderhistory as OrderHistoryService } from '../../services/orderhistory';

@Component({
  selector: 'app-orderhistory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orderhistory.html',
  styleUrls: ['./orderhistory.scss']
})
export class Orderhistory implements OnInit {

  history: any[] = [];

  constructor(private orderHistoryService: OrderHistoryService) {}

  ngOnInit() {
    this.orderHistoryService.getOrderHistory().subscribe((h: any[]) => {
      this.history = h;
    });
  }

}