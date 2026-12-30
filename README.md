# Weather Pal

**Use the app:** https://gravyfbg.github.io/Weather-Pal/

A live US weather app built around the radar: smooth storm animation, stackable radar and satellite layers, warnings, a 24-hour and 7-day forecast, and a little animated world that matches your weather. 3 themes: Pixel, Cute and Modern.

- Runs entirely in the browser (installable as a home-screen app). Hosted on GitHub Pages.
- US only.
- Everything shown is live, so it needs an internet connection. With no signal the app opens, but has nothing to show.
- No account, no sign-in, no API keys, no Google Cloud setup.
- No server of its own, no AI, no ads, no tracking.

## Files
Everything sits at the top level of the repo:
`index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `apple-touch-icon.png`, `README.md`.

The whole app is in `index.html`. `sw.js` makes sure the newest version opens, and saves pictures so they don't download twice.

## Turning on GitHub Pages
Repo → **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → Save. After a minute the app is at `https://gravyfbg.github.io/Weather-Pal/`.

## First run
1. Open the site and allow location, or pick a city in **Settings › Location**.
2. Add to home screen: Chrome ⋮ → **Add to home screen** (or **Install app**). On iPhone: Safari → Share → **Add to Home Screen**.

## Using the radar
- **Radar Settings** has a checkbox for each layer and a strength slider beside it. Check as many as you want.
  - **Radar:** rain and snow, the closest station up close, wind and storm height.
  - **Future radar:** off, or 30, 60 or 90 minutes past the real radar. It works when a rain layer is on. While it plays, the time and that part of the slider turn blue.
  - **Satellite:** photos of the land, and clouds that move with the radar.
  - **Also on the map:** warnings, storm cells, storm reports, radar stations, range rings and county lines.
- A small **Loading radar** or **Updating radar** badge shows while new pictures come in. A rough version plays first, then it sharpens. You can keep using the map.
- **Wind** draws small arrows on rain and snow that show which way it's moving. The arrows stay put on the map and only show through where it's raining or snowing. Longer is faster. The direction is measured from the radar and satellite pictures, with the forecast wind about 2 miles up filling in when there's too little rain to measure. Wind on the ground can blow a different way; that's under **Right now** in the forecast. Tap the map for the speed.
- Tap anywhere on the map to see what's falling there, plus any warning or storm at that spot.
- Rain runs green to red, snow is blue, ice is pink. The color key stays open at the bottom; tap **Key** to hide it.
- On wide screens, drag the bar between the forecast and the radar to resize them. **Full screen** hides everything but the radar. The scene has its own full screen button. Both fill the app's window, not the whole browser, and your phone's back button closes them.
- The speed button goes 0.5x, 1x, 2x, 4x. Views you've already loaded are kept for a while, so zooming back is instant.
- **+** and **−** zoom, **Default** goes back to the normal zoom, and **My Location** goes back to you.

## Is it raining right now?
The scene and the words under the temperature follow the radar right over you, not the forecast. If the radar is borderline, you see a few drops instead of a downpour, and the nearest weather station breaks the tie when its report is recent. Small changes have to last a minute and a half before the scene switches. Radar runs a few minutes behind and rain takes time to fall, so expect it to be off by a few minutes. **5 min** in **Settings** is the most accurate.

## Scenes and birds
Pick a scene in **Settings**: Home, City, Rooftops, Forest, Cave or Ocean. **Surprise me** changes it every hour. Your real weather, sun and season play in all of them.

Snow builds up in patches and covers everything after about an hour (sooner when it's heavy). It stays while it's freezing and melts when it warms up. The app works out how long it has been snowing from the radar and the forecast service, up to 6 hours back. Overcast, rain and snow fill the sky with solid gray cloud.

The same three birds live in every scene. On dry days they fly, land, sing, hop, peck, preen and chase each other. About every 30 seconds two of them talk, about the real forecast, where they are, or where they just were. High wind makes them nervous. In rain, snow or fog they hide and only their words show, except in the cave, where it's dry. At night they sleep. After a snowfall they hop around on the ground and leave footprints. During a real warning they only say **!**.

- **Names:** tap a bird to name it, or use **Settings**. Names stay on your device.
- **Bird sounds** start off. Turn them on in **Settings**.
- **Preview weather** shows any scene in any weather.

## Battery and data
- **Settings › Get new data every** sets how often the app checks for new data: 5, 10, 15, 30 or 60 minutes. **Refresh now** checks right away. Moving the map or changing layers still loads what's needed.
- Storm warnings follow the same schedule. Use 5 minutes when the weather is bad.
- Pictures that never change are saved on your device by `sw.js`, so they download once: radar and clouds for 5 hours, land photos for 90 days, map pieces for 60 days. Each kind has a limit, and the oldest go first. Warnings, the forecast and the check for new radar are never saved. **Settings › Saved pictures** clears them.
- A refresh downloads only the radar pictures the app doesn't already have. The forecast is checked at most every 15 minutes.
- The scene draws at 20 frames a second at most. In full screen the pixel scenes use twice as many dots; if a device can't keep up, they go back to the simpler version until the app is opened again. The radar and map draw at 40, or pick 20, 30, 40 or 60 in **Settings › Radar frame rate**. Neither one draws while it's off screen.

## Rain in the next 30 minutes
Tap a day in the 7-day list for a short summary, rain and snow amounts, wind, UV and sun times. The first three days give hours. After that it only says morning, afternoon or evening, because a forecast isn't that exact so far out.

The graph at the top of the forecast shows how hard rain, snow or ice may fall over the next 15, 30 or 60 minutes: light, moderate or heavy. Pick the length in **Settings › Rain and snow graph**. A flat line at the bottom means it should stay dry. If there's no line at all, the graph is waiting on the radar and says why. It comes from sliding the newest radar picture along the way the storm is moving, and the surface moves like water because it's an estimate, not a measurement.

A dashed line marks the minute it drops below freezing, if that happens inside the graph. A sentence under the graph warns about ice when something is falling near freezing, or when the ground may still be wet from the last 6 hours and it's freezing or about to. It goes by air temperature, so roads and bridges can freeze sooner or later than it says.

## What's real and what's a guess
- Radar pictures arrive every few minutes. The movement between them is estimated so it plays smoothly.
- Rain, snow and ice colors are a best guess from temperature.
- Clouds move between real satellite pictures, one every 10 minutes. The newest is usually 20 to 40 minutes old; after that, the clouds are a guess that keeps drifting the same way. The soft, wispy edges are drawn by the app. Snow on the ground can look like cloud.
- Future radar and the rain graph take the newest radar picture and slide it the way the rain has been moving. They don't use a weather model, so they can't show storms that haven't formed yet, or rain that is growing or fading. The further ahead, the less sure.
- **For warnings and safety decisions, rely on the National Weather Service.**

## Where the data comes from
| What | Source |
|---|---|
| Radar, warnings on the map, storm cells and reports | NOAA / National Weather Service, through the [Iowa Environmental Mesonet](https://mesonet.agron.iastate.edu/) |
| Forecast, wind arrows, temperatures for rain/snow colors, city search | [Open-Meteo](https://open-meteo.com/) (CC BY 4.0) |
| Alerts for your location, city name | [National Weather Service](https://www.weather.gov/) |
| Clouds | NOAA GOES satellites, processed by CIRA, from the [NOAA NESDIS map server](https://satellitemaps.nesdis.noaa.gov/arcgis/rest/services). If it is down, one still picture from NASA GIBS by day or the Iowa Environmental Mesonet at night |
| Land photos, zoomed out | [Sentinel-2 cloudless](https://s2maps.eu) by [EOX IT Services GmbH](https://eox.at) (Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0 |
| Land photos, up close | USDA and USGS, The National Map |
| Roads and labels | [OpenFreeMap](https://openfreemap.org/), © OpenMapTiles, data from OpenStreetMap |
| Map software | MapLibre GL JS |

These are free services with no guarantee they stay up. Open-Meteo's free service is for non-commercial use only, so the forecast needs a paid plan or a different source before the app makes any money.

## Your data
- Theme, saved cities, layers and your last location are saved only in your browser on that device. They don't sync between devices.
- To get your weather, the app sends your location to Open-Meteo and the National Weather Service. The map services can see which area you're looking at.
- Clearing the browser's data for the site erases all of it.

## Updating
Upload the changed files to the repo. GitHub can take a few minutes to put the new version up. Then open the app. If it was already open, a bar at the top says a new version is ready within about 10 minutes; tap it to update. You can also use **Settings › About › Get the latest version**. The version number and date there tell you which one you're running, and **Application updates** lists what changed. Settings saved on the phone are never touched by an update.

## Troubleshooting
- **"Radar server is not answering":** the radar source is down or busy. The app tries again every 2 minutes while it's open.
- **"Pick a city" instead of your weather:** location is blocked or wasn't answered. Allow it for the site in the browser's settings, or choose a city in Settings › Location.
- **"Forecast did not load":** Open-Meteo is busy, or this internet connection used up its free daily limit. The app tries again every minute.
- **"No radar on this browser":** the map needs 3D graphics (WebGL 2). Turn on hardware acceleration in the browser's settings, or try another browser.
- **Land photos look soft up close:** that's as sharp as the free government photos get.
