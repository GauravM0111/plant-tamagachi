def gen_background_img(humidity_percentage: number):
    global top, bottom, boundary, background, STEP_RATIO
    if humidity_percentage <= 50:
        top = 1
        # white
        # brown
        bottom = 7
    else:
        # blue
        top = 8
        # white
        bottom = 1
        boundary += 0 - 50
    background = image.create(S_WIDTH, S_HEIGHT)
    STEP_RATIO = 120 / 100
    boundary = (humidity_percentage + boundary) * 2 * STEP_RATIO
    background.fill_rect(0, 0, S_WIDTH, S_HEIGHT, bottom)
    background.fill_rect(0, 0, S_WIDTH, boundary, top)
    return background
STEP_RATIO = 0
background: Image = None
boundary = 0
bottom = 0
top = 0
S_HEIGHT = 0
S_WIDTH = 0
S_WIDTH = 160
S_HEIGHT = 120
# min = 200; max = 2000
HUMIDITY = 500
for num_perc in range(101):
    scene.set_background_image(gen_background_img(num_perc))
    pause(100)