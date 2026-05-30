import { Component } from '@angular/core';
import axios from 'axios';

@Component({
  selector: 'app-meeting',
  templateUrl: './meeting.component.html',
  styleUrls: ['./meeting.component.css']
})
export class MeetingComponent {

  text: string = "";
  result: any = null;
  loading: boolean = false;

  async generateSummary() {
    try {
      this.loading = true;

      const response = await axios.post(
        "http://localhost:5000/api/meeting/summarize",
        { text: this.text }
      );

      this.result = response.data;
      this.loading = false;

    } catch (error) {
      console.log("Error:", error);
      this.loading = false;
    }
  }
}