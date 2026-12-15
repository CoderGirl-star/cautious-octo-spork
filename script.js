function setup() {
    createCanvas(windowWidth, windowHeight)
    colours = ["red", "orange", "yellow", "blue", "cyan", "lime", "green", "violet", "purple", "magenta"]
    purplegradients = ["darkviolet", "magenta", "violet", "purple", "orchid", "darkorchid", "indigo"]
    bluegradients = ["royalblue", "cyan", "lightblue", "lightcyan", "lightskyblue", "dodgerblue", "white", "skyblue", "aliceblue", "aqua", "turquoise"]
    loadImage 
}
function draw() {
    frameRate(15)
    sn0w()
}


function circl3() {
    background("powderblue")
    strokeWeight(10)
    noFill()
    for (x = 0; x < 50; x++) {
        circle(random(100, width - 150), random(0, height), random(5, 100))
        stroke(bluegradients[Math.floor(Math.random() * bluegradients.length)])
    }

}

function sn0w() {
    background("darkBlue")
    strokeWeight(2)
    for (x = 0; x < height; x++) {
        fill("white")
        circle(random(0, width), x, 15)
        stroke("powderblue")
        
    }

}

function tree(){
    fill("DarkGreen")
    triangle(height/2, width/2, width/2 - 50, height/2 - 50, width/2 - 200, height/2 + 500)
}