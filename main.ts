radio.setGroup(44)
let strip = neopixel.create(DigitalPin.P16, 8, NeoPixelMode.RGB)
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P12) == 1) {
        strip.showColor(neopixel.colors(NeoPixelColors.Red))
        basic.showIcon(IconNames.SmallDiamond)
        radio.sendString("movimiento")
    } else {
        strip.showColor(neopixel.colors(NeoPixelColors.White))
        basic.clearScreen()
        radio.sendString("esperando")
    }
    basic.pause(1000)
})
