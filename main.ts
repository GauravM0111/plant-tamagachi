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

    background.fillRect(0, 0, S_WIDTH, S_HEIGHT, top)
    background.fillRect(0, 0, S_WIDTH, S_HEIGHT - boundary, bottom)

    return background
}

let pip = sprites.create(assets.image`PipIdle`)
let last_watered_at = rtcModules.readTime()
let last_humidity = 0
function set_pip(humidity_perc: number) {
    let idle_image = assets.image`PipIdle`
    let watering_image = assets.image`PipWatering`
    
    if (humidity_perc <= 30) {
        idle_image = assets.image`PipDry`
        watering_image = assets.image`PipDryWatering`
    }

    if (humidity_perc > last_humidity) {
        pip.setImage(watering_image)
        last_watered_at = rtcModules.readTime()
        last_humidity = humidity_perc
    } else {
        pip.setImage(idle_image)
    }
}

for (let num_perc = 0; num_perc <= 100; num_perc++) {
    set_pip(num_perc)
    scene.setBackgroundImage(gen_background_img(num_perc))
    if (num_perc % 10 == 0) {
        for (let i = 0; i < 10; i++) {
            set_pip(num_perc)
            scene.setBackgroundImage(gen_background_img(num_perc))
            pause(100)
        }
    }
    pause(100)
}
