import { render } from 'lit-html';
import { renderNotification } from './components/notification.js';

export const notificationState = {
  notifications: []
};

/**
 * Remove notification by UUID with fade out animation
 *
 * @param {string} uuid - Unique identifier of the notification
 * @param {HTMLElement} el - DOM element of the notification
 * @returns {void}
 */
export const removeNotification = (uuid, el) => {
  const notification = notificationState.notifications.find(notif => notif.uuid === uuid);
  if(!notification) return;
  
  notification.isFadingOut = true;

  render(renderNotification(notification), el);

  setTimeout(() => {
    notificationState.notifications = notificationState.notifications.filter(notif => notif.uuid !== uuid);
    el.remove();
  }, 300);
};

/**
 * Append a new notification to the notification container
 *
 * @param {string} message - Message to display in the notification
 * @param {'info'|'success'|'error'|'warning'|'add_to_cart'} type - Type of the notification
 * @param {number} duration - Duration in milliseconds before auto-removal (min: 2000, max: 600000)
 * @returns {void}
 */
export const appendNotification = (message, type = 'info', duration = 3000) => {
  const uuid = crypto.randomUUID();
  const notification = { uuid, message, type, isFadingIn: true, isFadingOut: false };

  const container = document.querySelector("#notification-container");

  const el = document.createElement('div');
  el.id = `notification-${uuid}`;
  container.appendChild(el);
  notificationState.notifications.push(notification);
  render(renderNotification(notification), el);

  setTimeout(() => {
    notification.isFadingIn = false;
    render(renderNotification(notification), el);
  }, 300);

  setTimeout(() => removeNotification(uuid, el), Math.min(Math.max(duration, 2000), 600000));
};