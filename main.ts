type States = "end" | "ready" | "running"
let state: States = "end"
let Light = 0

Light = input.lightLevel()

radio.setFrequencyBand(37)
radio.setTransmitPower(4)

radio.setGroup(240)

input.onButtonPressed(Button.A, function () {
    radio.sendValue("End", control.millis())
})


radio.onReceivedValue(function (name: string, value: number) {
    if (name === "Start") {

    }
})
