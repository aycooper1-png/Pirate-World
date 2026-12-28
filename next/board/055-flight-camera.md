# 055 · Keep the flight camera above roofs

Status: ready for review. This changes the third-person flight camera only. It samples the drawn district geometry below the current camera perch and raises the camera above the highest surface at that spot. The camera lowers gradually as the roof recedes. First-person and ground cameras use their existing positions.

Both Chromium phone layouts reproduced the original clipping geometry at the Test Island castle. Four distinct roof positions in each layout would have put the old camera below the roof. The new camera clears the roof by at least 1.8 game units in each sampled pose. The grounded camera returns to its nominal height. Physical touch takeoff, climb, crossing a real roof and landing at Lantern Row, Lark Quay also pass in each orientation.

Run the renderer fixture from next/ with `PORT=8765 CHROME=/path/to/chromium node air-camera-browser.cjs` while serving the directory on port 8765.
