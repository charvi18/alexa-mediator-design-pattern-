import { Device } from "./Device";
import { SmartMediator } from "./SmartMediator";

export class Fan extends Device {

    constructor(mediator: SmartMediator, name: string) {
        super(mediator, name);
    }

    send(event: string): void {
        this.mediator.sendCommand(event, this);
    }

    receive(event: string): void {
        console.log(`${this.name} -> ${event}`);
    }
}