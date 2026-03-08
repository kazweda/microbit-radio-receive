radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        basic.showString("A")
    } else if (receivedNumber == 2) {
        basic.showString("B")
    } else if (receivedNumber == 3) {
        basic.showString("A+B")
    }
})
radio.setGroup(10)
basic.showIcon(IconNames.Happy)
basic.pause(1000)
basic.forever(function () {
	
})
