export type notificationType = 'success' | 'error' | 'warning' | 'info';

export class demoNotification {
    constructor(private type: notificationType, private message: string) {}

    send(message: string) {
        console.log(
            `%c[${this.type.toUpperCase() }]:%c ${message}`,
            "color: white; background-color: red ; padding: 5px;",
            "color: white; background-color: blue ; padding: 5px;"
        );
    }
}