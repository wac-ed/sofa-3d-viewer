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

Upload `view-in-3d.js` and `sofa-3d-viewer-ar.html`. Put the button inside the picture's container, which needs `position: relative`:

```html
<view-in-3d src="sofa-3d-viewer-ar.html" arm="left"></view-in-3d>
<script src="view-in-3d.js"></script>
```

- `arm="left"` or `arm="right"` picks the version. It can be changed at any time.
- Style the button with `--v3d-bg`, `--v3d-ink`, `--v3d-radius` and `--v3d-font`.
- Linking to the viewer directly: add `#left` or `#right` to its address.

## AR

Needs an `https://` address and a phone browser. The sofa follows the phone as it tilts and turns, not as you walk. It assumes the phone is held about 1.45 m above the floor.

## Before going live

- The sofa's shape and size are estimated from a photo. Replace them with the maker's dimensions.
- AR has been tested with a simulated phone and camera, not yet on a real device.
