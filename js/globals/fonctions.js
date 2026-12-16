export function round(number, ndigits) {
    return Math.round(number * ndigits) / ndigits
}

export function degToRad(degres) {
    return degres * (Math.PI / 180);
}

export function radToDeg(radians) {
    return radians * (180 / Math.PI);
}