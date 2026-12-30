# Sofa 3D viewer

An interactive 3D sectional sofa for product pages, with a phone camera (AR) view and a person for scale.

| File | What it is |
| --- | --- |
| `sofa-3d-viewer-ar.html` | The viewer. Model, textures, lighting and code are all in this one file. |
| `index.html` | Opens the viewer when the site's main address is visited. |
| `view-in-3d.js` | A "View in 3D" button that opens the viewer full screen. |
| `example.html` | The button on a sample product picture. |
| `sofa.jpg` | Sample picture, rendered from the 3D model. |

## Add it to a page

Upload `view-in-3d.js`, `sofa-3d-viewer-ar.html` and the `ar` folder. Put the button inside the picture's container, which needs `position: relative`:

```html
<view-in-3d src="sofa-3d-viewer-ar.html" arm="left"></view-in-3d>
<script src="view-in-3d.js"></script>
```

- `arm="left"` or `arm="right"` picks the version. It can be changed at any time.
- Style the button with `--v3d-bg`, `--v3d-ink`, `--v3d-radius` and `--v3d-font`.
- Linking to the viewer directly: add `#left` or `#right` to its address.

## AR

"See it in your room" opens the phone's own AR: Quick Look on iPhone, Scene Viewer on Android. Both find the real floor and keep the sofa at true size (resizing is switched off).

- Keep the `ar` folder beside `sofa-3d-viewer-ar.html`, on an `https://` address. It holds one file per arm side and person option: `.usdz` for iPhone, `.glb` for Android.
- `vercel.json` sets the file types. On another host, serve `.usdz` as `model/vnd.usdz+zip` and `.glb` as `model/gltf-binary`.
- If the `ar` folder is missing, the button falls back to a simple camera preview that cannot detect the floor.

## Before going live

- The sofa's size (about 297 x 198 x 79 cm) is estimated from a photo. The AR files must be regenerated with the maker's dimensions.
- Test AR on a real iPhone and a real Android phone.
