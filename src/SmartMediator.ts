import { Device } from "./Device";

export interface SmartMediator {
   
    sendCommand(event: string, device: Device): void;
}