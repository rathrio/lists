import RootStore from './RootStore';
import { action, computed, makeObservable, observable } from 'mobx';

const EMPTY_NOTIFICATION = { message: '', notificationClass: '' };

class NotificationStore {
  private rootStore: RootStore;
  private currentTimeouts: any[] = [];

  notification = EMPTY_NOTIFICATION;

  constructor(rootStore: RootStore) {
    makeObservable(this, {
      notification: observable,
      hasNotification: computed,
      clearNotification: action,
      showNotification: action,
    });
    this.rootStore = rootStore;
  }

  get hasNotification() {
    return !!this.notification.message;
  }

  clearNotification = () => {
    this.clearTimeouts();
    this.notification = EMPTY_NOTIFICATION;
  };

  showNotification = (
    message: string,
    notificationClass = 'is-success',
    clearAfter = 4000
  ) => {
    this.clearTimeouts();
    this.notification = { message, notificationClass };
    this.currentTimeouts.push(
      setTimeout(() => {
        this.notification.notificationClass += ' fade-out';
        this.currentTimeouts.push(
          setTimeout(() => (this.notification = EMPTY_NOTIFICATION), 400)
        );
      }, clearAfter)
    );
  };

  private clearTimeouts = () => {
    this.currentTimeouts.forEach((timeout) => clearTimeout(timeout));
    this.currentTimeouts = [];
  };
}

export default NotificationStore;
