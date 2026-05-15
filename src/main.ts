import { AlexaMediator } from "./AlexaMediator";
import { Light } from "./Light";
import { AC } from "./AC";
import { Fan } from "./Fan";

const alexa = new AlexaMediator();

const light = new Light(alexa, "Living Room Light");
const ac = new AC(alexa, "Samsung AC");
const fan = new Fan(alexa, "Ceiling Fan");

alexa.setLight(light);
alexa.setAC(ac);
alexa.setFan(fan);

// Movie mode
light.send(" ");

// Sleep mode
fan.send("SLEEP_MODE");