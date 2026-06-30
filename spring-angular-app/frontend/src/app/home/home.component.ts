import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface MessageResponse {
  text: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <main class="home">
      @if (message) {
        <p class="message">{{ message }}</p>
      } @else if (error) {
        <p class="error">{{ error }}</p>
      } @else {
        <p class="loading">Loading...</p>
      }
    </main>
  `,
  styles: `
    .home {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
    }

    .message {
      font-size: 1.5rem;
      color: #1a1a1a;
    }

    .loading,
    .error {
      font-size: 1rem;
      color: #666;
    }

    .error {
      color: #b00020;
    }
  `
})
export class HomeComponent implements OnInit {
  private readonly http = inject(HttpClient);

  message = '';
  error = '';

  ngOnInit(): void {
    this.http.get<MessageResponse>('/api/message').subscribe({
      next: (response) => {
        this.message = response.text;
      },
      error: () => {
        this.error = 'Unable to load message from backend.';
      }
    });
  }
}
