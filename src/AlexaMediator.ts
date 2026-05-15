import { SmartMediator } from "./SmartMediator";
import { Device } from "./Device";
import { Light } from "./Light";
import { AC } from "./AC";
import { Fan } from "./Fan";

export class AlexaMediator implements SmartMediator {


    private light!: Light;
    private ac!: AC;
    private fan!: Fan;

    setLight(light: Light): void {
        this.light = light;
    }

    setAC(ac: AC): void {
        this.ac = ac;
    }

    setFan(fan: Fan): void {
        this.fan = fan;
    }

    sendCommand(event: string, device: Device): void {
        if(this.sendCommand==null){
            console.log("not a valid command")

        }

        console.log(`\nAlexa received command: ${event}`);

        if (event === "MOVIE_MODE") {

            this.light.receive("DIM LIGHTS");
            this.ac.receive("SET TEMP TO 22°C");
            this.fan.receive("TURN OFF FAN");

        } else if (event === "SLEEP_MODE") {

            this.light.receive("TURN OFF LIGHTS");
            this.ac.receive("SET TEMP TO 24°C");
            this.fan.receive("TURN ON FAN");

        } else {

            console.log("Unknown command");
        }
    }
}