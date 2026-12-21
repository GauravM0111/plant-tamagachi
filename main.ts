let S_HEIGHT = 120
let S_WIDTH = 160

function gen_background_img (humidity_percentage: number) {
    let boundary = 0
    let bottom = 0
    let top = 0
    
    if (humidity_percentage <= 50) {
        top = 1         // white
        bottom = 13     // brown
    } else {
        top = 9         // blue
        bottom = 1      // white
        boundary -= 50
    }

    let background = image.create(S_WIDTH, S_HEIGHT)
    let STEP_RATIO = 120 / 100
    boundary = (humidity_percentage + boundary) * 2 * STEP_RATIO

    background.fillRect(0, 0, S_WIDTH, S_HEIGHT, bottom)
    background.fillRect(0, 0, S_WIDTH, boundary, top)

    return background
}

for (let num_perc = 0; num_perc <= 100; num_perc++) {
    scene.setBackgroundImage(gen_background_img(num_perc))
    pause(100)
}
