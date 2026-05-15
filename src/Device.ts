import { SmartMediator } from "./SmartMediator";

export abstract class Device {

    protected mediator: SmartMediator;
    protected name: string;

    constructor(mediator: SmartMediator, name: string) {
        this.mediator = mediator;
        this.name = name;
    }

    abstract send(event: string): void;

    abstract receive(event: string): void;
}