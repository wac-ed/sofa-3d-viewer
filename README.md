# Sofa 3D viewer

An interactive 3D sectional sofa for product pages, with a phone camera (AR) view and a person for scale.

| File | What it is |
| --- | --- |
| `sofa-3d-viewer-ar.html` | The viewer. Model, textures, lighting and code are all in this one file. |
| `index.html`, `assets/`, `images/`, `3d/` | Built sample product page: dummy shop, 13 covers, 3D view built in. Its source is in the separate template project. |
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

"See it in your room" uses 8th Wall floor tracking in the page. It works from one floor level in real metres, so the sofa can only stand on and slide along the floor. It needs an `https://` address, camera and motion access, and an internet connection (the engine loads from jsDelivr, version 1.0.0).

"Use my phone's own AR instead" opens Quick Look (iPhone) or Scene Viewer (Android) with the files in `ar`. Those can also land on tables. Without the `ar` folder this option is hidden.

## Size

280 L x 220 W x 75 H cm, from the maker's dimension drawing. The model was built from a photo and scaled to that size.

## Third-party licence

Floor tracking: 8th Wall XR Engine, (c) 2026 Niantic Spatial, Inc., used under the [XR Engine License Agreement](https://github.com/8thwall/engine/blob/main/LICENSE). Provided as is, without warranties. Keep the credit shown in the AR guide. three.js is MIT licensed.

## Before going live

- Test AR on a real iPhone and a real Android phone.
