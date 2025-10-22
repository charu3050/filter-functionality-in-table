import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { userService } from './user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  data: any;
  searchValue: any;
  filteredData: any;
  constructor(private userService: userService) {
    this.getUsers();
  }

  getUsers() {
    this.userService.getUsers().subscribe((res) => {
      console.log(res);
      this.data = res;
      this.filteredData = res;
    });
  }

  onSearch() {
    if (!this.searchValue) {
      this.filteredData = this.data; // reset if search box is empty
      return;
    }

    this.filteredData = this.data.filter((val: any) =>
      val.name.toLowerCase().includes(this.searchValue.toLowerCase())
    );
  }
}
