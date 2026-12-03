# Texture Assets — Sources & Attribution

All imagery here is **NASA public domain**. Credit is not legally required but is
customary: *"Imagery courtesy NASA."*

Downloaded 2026-08-11. Originals were downsampled locally (macOS `sips`) — the
`Local` column is what ships in the repo.

## `earth/`

| File | Local | Source product | URL |
|---|---|---|---|
| `day.jpg` | 4096×2048, 1.7 MB | Blue Marble Next Generation — topography & bathymetry, Dec 2004 | `eoimages.gsfc.nasa.gov/images/imagerecords/73000/73909/world.topo.bathy.200412.3x5400x2700.jpg` |
| `night.jpg` | 2048×1024, 257 KB | Black Marble / VIIRS Day-Night Band, 2012 | `eoimages.gsfc.nasa.gov/images/imagerecords/79000/79765/dnb_land_ocean_ice.2012.3600x1800.jpg` |
| `clouds.jpg` | 2048×1024, 824 KB | Blue Marble combined cloud composite | `eoimages.gsfc.nasa.gov/images/imagerecords/57000/57747/cloud_combined_2048.jpg` |
| `elevation.jpg` | 2048×1024, 172 KB | GEBCO-08 revised elevation (land only; ocean is 0) | `eoimages.gsfc.nasa.gov/images/imagerecords/73000/73934/gebco_08_rev_elev_21600x10800.png` |

### Notes for the Earth shader

- `day.jpg` is the sunlit albedo. `night.jpg` supplies city lights on the dark
  side of the terminator — blend by `dot(normal, sunDir)` with a soft falloff.
- `clouds.jpg` is a **luminance** map, not RGBA. Use the red channel as alpha and
  render on a slightly larger sphere so clouds cast a parallax offset.
- `elevation.jpg` doubles as the **ocean/specular mask**: ocean is exactly 0 in
  this product, so `step(eps, elevation)` gives land. Threshold with a small
  epsilon — low-lying land (Amazon basin) is dark but non-zero.
- `elevation.jpg` also drives a derived normal map (finite differences in the
  fragment shader) for terrain relief near the terminator.

## `moon/`

| File | Local | Source product | URL |
|---|---|---|---|
| `color.jpg` | 1024×512, 136 KB | LRO LROC colour-corrected global mosaic | `svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_poles_1k.jpg` |
| `height.jpg` | 1024×512, 109 KB | LRO LOLA digital elevation model (8-bit) | `svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/ldem_3_8bit.jpg` |

Use `height.jpg` as a displacement map on a moderately tessellated sphere, or as
a bump map at lower LODs.

## Still to source

- `models/stellar1.glb` — the STELLAR-1 hero model (Blender-authored or
  NASA 3D Resources, re-dressed). Owner TBD.
- Environment/IBL map for metal reflections. NASA does not publish HDRIs; either
  a CC0 Poly Haven studio HDRI or a procedurally generated cube map.
