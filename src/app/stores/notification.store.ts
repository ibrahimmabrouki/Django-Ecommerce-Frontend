import {
  signalStore,
  withState,
  withMethods,
  patchState,
  signalMethod,
  withComputed,
  withHooks,
} from '@ngrx/signals';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Toaster } from '../services/toaster';
import { Notification } from '../models/notification';
import { EcommerceStore } from '../ecommerce.store';
import { notificationService } from '../client-services/notification.service';
import { effect } from '@angular/core';

export type NotificationState = {
  notifications: Notification[];
  panelOpen: boolean;
  page: number;
  loading: boolean;
  hasMore: boolean;
  unreadCount: number;
};

export const NotificationStore = signalStore(
  { providedIn: 'root' },

  withState<NotificationState>({
    notifications: [],
    panelOpen: false,
    page: 1,
    loading: false,
    hasMore: true,
    unreadCount: 0,
  }),

  withComputed(({ notifications }) => {
    const ecommerceStore = inject(EcommerceStore);

    return {
      user: ecommerceStore.user,
    };
  }),

  withMethods((store, toaster = inject(Toaster), router = inject(Router)) => ({
    togglePanel: () => {
      patchState(store, { panelOpen: !store.panelOpen() });
    },

    closePanel: () => {
      patchState(store, { panelOpen: false });
    },

    //first load
    loadNotifications: signalMethod(async (page: number = 1) => {
      try {
        patchState(store, { loading: true });

        const response = await notificationService.getNotifications(page);

        patchState(store, {
          notifications: response.results,
          page,
          loading: false,
          hasMore: !!response.next,
        });
      } catch (error) {
        console.error(error);
        toaster.error('Failed to load notifications');
        patchState(store, { loading: false });
      }
    }),

    //for the infinite scroll
    loadMoreNotifications: async () => {
      if (store.loading() || !store.hasMore()) return;

      try {
        patchState(store, { loading: true });

        const nextPage = store.page() + 1;
        const response = await notificationService.getNotifications(nextPage);

        patchState(store, {
          notifications: [...store.notifications(), ...response.results],
          page: nextPage,
          loading: false,
          hasMore: !!response.next,
        });
      } catch (error) {
        console.error(error);
        toaster.error('Failed to load more notifications');
        patchState(store, { loading: false });
      }
    },

    markAllAsRead: signalMethod(async () => {
      try {
        // Call the backend API first
        await notificationService.markAllAsRead();

        // Then update local state
        const updated = store.notifications().map((n) => ({ ...n, isRead: true }));

        patchState(store, { notifications: updated, unreadCount: 0 });
      } catch (error) {
        console.error(error);
        toaster.error('Failed to mark all notifications as read');
      }
    }),

    loadUnreadCount: signalMethod(async () => {
      try {
        const count = await notificationService.countUnreadNotifications();
        patchState(store, { unreadCount: count });
      } catch (error) {
        console.error(error);
      }
    }),

    markNotificationAsRead: signalMethod(async (id: number) => {
      try {
        const notification = store.notifications().find((n) => n.id === id);
        if (!notification || notification.isRead) return;

        await notificationService.markAsRead(id);
        const updated = store
          .notifications()
          .map((n) => (n.id === id ? { ...n, isRead: true } : n));

        patchState(store, {
          notifications: updated,
          unreadCount: Math.max(0, store.unreadCount() - 1),
        });
      } catch (error) {
        console.error(error);
      }
    }),

    onLogout: () => {
      patchState(store, {
        notifications: [],
        panelOpen: false,
        page: 1,
        loading: false,
        hasMore: true,
        unreadCount: 0,
      });
    },
  })),

  withHooks({
    onInit(store) {
      // automatically load notifications when store initializes

      // optional: react to user changes later if needed
      effect(() => {
        const user = store.user();

        if (!user) {
          // clear everything when user logs out
          patchState(store, {
            notifications: [],
            unreadCount: 0,
            page: 1,
            hasMore: true,
          });
          return;
        }

        // only load when user exists
        store.loadNotifications(1);
        store.loadUnreadCount(undefined);
      });
    },
  }),
);
