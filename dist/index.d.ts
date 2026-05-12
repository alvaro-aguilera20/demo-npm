type notificationType = 'success' | 'error' | 'warning' | 'info';
declare class demoNotification {
    private type;
    private message;
    constructor(type: notificationType, message: string);
    send(message: string): void;
}

export { demoNotification, type notificationType };
