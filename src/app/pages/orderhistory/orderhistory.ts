import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderHistory, OrderHistoryItem } from '../../services/orderhistory';

@Component({
  selector: 'app-orderhistory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orderhistory.html',
  styleUrls: ['./orderhistory.scss']
})
export class Orderhistory implements OnInit {

  history: OrderHistoryItem[] = [];

  constructor(private orderHistoryService: OrderHistory) {}

  ngOnInit() {
    // Subscribe to history updates
    this.orderHistoryService.history$.subscribe((h: OrderHistoryItem[]) => {
      this.history = h;
    });
  }
}