import {
  Component,
  inject,
  viewChild,
  ElementRef,
  effect,
  ChangeDetectionStrategy,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { NotificationStore } from '../../stores/notification.store';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [MatIcon, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (store.panelOpen()) {
      <!-- Overlay -->
      <!-- inset-0 means the element spans the entire viewport (cover all the screen) 
        => it is fixed and top: 0; right: 0; bottom: 0; left: 0;
        (click) = "close()" means that is the user click outside the panel it will toggle visibility-->

      <div class="fixed inset-0 z-40" (click)="close()"></div>

      <!-- Panel -->
      <!-- absolute to control position in the above element 
        top-[calc(100%+14px)] to place the panel below the trigger (header)
        max-w-[95vw] on small screens it cant be more that 95% or the viewport -->
      <div
        class="absolute right-0 md:right-20 left-0 md:left-auto mx-auto md:mx-0
               top-[calc(100%+14px)] z-50
               w-[500px] max-w-[95vw]
               origin-top animate-drop-in"
      >
        <div
          class="relative rounded-[16px] p-4
                 border border-transparent
                 bg-white/80 backdrop-blur-xl
                 shadow-[0_25px_60px_rgba(0,0,0,0.18)]
                 hover:shadow-[0_35px_80px_rgba(59,130,246,0.25)]
                 transition duration-300"
        >
          <!-- gradient border -->
          <div
            class="absolute inset-0 rounded-[16px] p-[1px]
                   bg-gradient-to-tr from-blue-400/40 via-transparent to-blue-200/40
                   pointer-events-none"
          >
            <div class="w-full h-full rounded-[16px] bg-white/80 backdrop-blur-xl"></div>
          </div>

          <!-- glow -->
          <div
            class="absolute inset-0 rounded-[16px]
                   bg-gradient-to-tr from-blue-400/10 via-transparent to-blue-200/10
                   pointer-events-none"
          ></div>

          <!-- Header -->
          <div
            class="relative flex items-center justify-between pb-3
         border-b border-[var(--color-border)]"
          >
            <div class="flex items-center gap-2">
              <div
                class="w-9 h-9 flex items-center justify-center rounded-full
             bg-blue-100 text-[var(--color-primary)]
             shadow-[0_6px_16px_rgba(59,130,246,0.25)]"
              >
                <mat-icon>notifications</mat-icon>
              </div>

              <h3 class="text-[16px] font-semibold text-[var(--color-text)]">Notifications</h3>
            </div>

            <!-- Mark all as read -->
            <button
              class="flex items-center justify-center w-9 h-9 rounded-full
           text-gray-500 hover:text-blue-600
           hover:bg-blue-50 transition"
              (click)="store.markAllAsRead()"
            >
              <mat-icon>done_all</mat-icon>
            </button>
          </div>

          <!-- Content -->
          <!-- max-h-[300px] The notifications area can only be 300px high. 
             overflow-y-auto If the content is taller than 300px, this div becomes scrollable.
             flex flex-col gap-3 Displays notification cards vertically with spacing between them.-->
          <div
            #notificationsContainer
            class="relative mt-4 flex flex-col gap-3 max-h-[300px] overflow-y-auto"
            (scroll)="onContainerScroll($event)"
          >
            <!-- If there are no notifications, show this: -->
            @if (store.notifications().length === 0) {
              <div
                class="rounded-[12px] border border-[var(--color-border)]
                       bg-[var(--color-surface)] p-4 text-center text-sm
                       text-[var(--color-text-muted)]"
              >
                No notifications
              </div>
            } @else {
              @for (n of store.notifications(); track n.id) {
                <!-- Each notification is a button. 
                store.markAsRead(n.id) to mark it as read -->
                <button
                  class="group w-full text-left rounded-[12px] p-4
                         border border-[var(--color-border)]
                         bg-[var(--color-surface)]
                         shadow-[0_6px_14px_var(--color-shadow)]
                         transition duration-200 ease-out
                         hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(59,130,246,0.15)]"
                  (click)="onNotificationClick(n.id, n.isRead)"
                >
                  <div class="flex items-start gap-3">
                    <!-- icon -->
                    <div
                      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full
                             bg-blue-100 text-[var(--color-primary)]"
                    >
                      <!-- This chooses the icon depending on the notification type. -->
                      <mat-icon>
                        {{
                          n.type === 'OFFER'
                            ? 'local_offer'
                            : n.type === 'RESTOCK'
                              ? 'inventory'
                              : n.type === 'NEW_PRODUCT'
                                ? 'new_releases'
                                : 'notifications'
                        }}
                      </mat-icon>
                    </div>

                    <!-- content -->
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center justify-between">
                        <!-- If the title is too long, it cuts it with .... -->
                        <h4 class="text-[14px] font-semibold text-[var(--color-text)] truncate">
                          {{ n.title }}
                        </h4>

                        <!-- If notification is unread, show the glowing indicator. -->
                        @if (!n.isRead) {
                          <div class="relative flex items-center justify-center w-6 h-6">
                            <!-- Makes it pulse. -->
                            <span
                              class="absolute h-5 w-5 rounded-full bg-blue-500/30 blur-md animate-ping"
                            ></span>
                            <span
                              class="absolute h-3 w-3 rounded-full bg-blue-400/70 blur-sm"
                            ></span>
                            <span
                              class="relative h-2.5 w-2.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_12px_rgba(59,130,246,1)] ring-2 ring-white"
                            ></span>
                          </div>
                        }
                      </div>
                      <!-- Limits the message to 2 lines. -->
                      <p class="mt-1 text-[12px] text-[var(--color-text-muted)] line-clamp-2">
                        {{ n.message }}
                      </p>

                      <span class="text-[10px] text-gray-400 mt-1 block">
                        {{ n.createdAt | date: 'short' }}
                      </span>
                    </div>
                  </div>
                </button>
              }

              <!-- Sentinel -->
              <!-- #scrollSentinel  This gives the div a template reference name. => viewChild('scrollSentinel') 
                When the user scrolls down and this div becomes visible, load more notifications.-->
              <div #scrollSentinel class="flex justify-center p-3 w-full">
                @if (store.loading()) {
                  <p class="text-xs text-gray-400">Loading more...</p>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      @keyframes dropIn {
        from {
          opacity: 0;
          transform: translateY(-12px) scale(0.96);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @keyframes dropOut {
        from {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        to {
          opacity: 0;
          transform: translateY(-12px) scale(0.96);
        }
      }

      .animate-drop-in {
        animation: dropIn 0.22s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .animate-drop-out {
        animation: dropOut 0.18s ease forwards;
      }
    `,
  ],
})
export class Notification {
  store: any = inject(NotificationStore);

  // This gets the real HTML element with: #scrollSentinel
  // ElementRef means Angular gives you access to the actual DOM element.
  sentinel = viewChild('scrollSentinel', { read: ElementRef });
  notificationsContainer = viewChild('notificationsContainer', { read: ElementRef });

  // constructor is used to create an effect that runs whenever the component is initialized.
  constructor() {
    // effect is used to run a piece of code whenever the component is initialized or when any of its dependencies change. onCleanup is used to clean up any resources when the component is destroyed.
    // IntersectionObserver is a browser API that allows you to execute a callback when an element (the sentinel) enters or leaves the viewport. In this case, it's used to load more notifications when the user scrolls to the bottom of the notification panel.
    effect((onCleanup) => {
      //This gets the actual HTML element. If the element doesn't exist, we return early to avoid errors.
      const element = this.sentinel()?.nativeElement;
      if (!element) return;

      // IntersectionObserver is a browser API.
      // It watches an element and tells you when that element becomes visible on the screen or inside a scroll area.
      const observer = new IntersectionObserver(
        // entries is an array of observed elements. We only observe one element (the sentinel), so we check entries[0].
        (entries) => {
          if (entries[0].isIntersecting) {
            console.log('Sentinel visible - loading more notifications');
            this.store.loadMoreNotifications();
          }
        },
        // Trigger when at least 10% of the sentinel is visible.
        { threshold: 0.1 },
      );
      // This starts watching the sentinel.
      observer.observe(element);
      // When the component updates or the sentinel changes, Angular disconnects the old observer.
      // Without this, you could create many observers and call the API multiple times.
      onCleanup(() => observer.disconnect());
    });
  }

  onNotificationClick(id: number, isRead: boolean) {
    if (!isRead) {
      this.store.markNotificationAsRead(id);
    }
  }

  onContainerScroll(event: any) {
    const scrollTop = event.target.scrollTop;
    const scrollHeight = event.target.scrollHeight;
    const clientHeight = event.target.clientHeight;

    // Trigger load more when user is 80% down the list
    if (scrollTop + clientHeight >= scrollHeight * 0.8) {
      if (!this.store.loading() && this.store.hasMore()) {
        console.log('Scroll threshold reached - loading more notifications');
        this.store.loadMoreNotifications();
      }
    }
  }

  close() {
    const panel = document.querySelector('.animate-drop-in');
    panel?.classList.remove('animate-drop-in');
    panel?.classList.add('animate-drop-out');

    setTimeout(() => {
      this.store.closePanel();
    }, 180);
  }
}
