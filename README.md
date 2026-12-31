# E-GLOBE · Earth Orientation

An interactive scientific globe for exploring the orientation and rotation of the Earth: time scales, celestial pole, polar motion, length of day, and solar illumination. It runs entirely in the browser and works offline once installed.

**Live application:** https://rakawi182.github.io/E-GLOBE/

## Features

**Globe**
- Orthographic projection of a spherical Earth, up to 50× zoom with an adaptive graticule.
- Day imagery, night lights, terrain relief, sun glint on water, twilight bands and terminator.
- Coastlines, national borders, time zones, place names and physical features, with offline search.
- Oblique view with the north ecliptic pole up.

**Earth orientation and time**
- Earth Rotation Angle, GMST, GAST, UT1−UTC, LOD and polar motion *x, y*.
- Diurnal and semidiurnal ocean-tide and libration terms.
- Celestial Intermediate Pole: *X, Y*, precession, nutation, and observed *dX, dY*.
- Annual and Chandler wobble decomposition.
- Length of day excitation from atmosphere, ocean, hydrology and sea level.
- UTC, UT1, TAI, GPS, TT, TDB, TCG, TCB, ΔT, MJD and Julian epoch.

**At a marker**
- Rotational speed, local apparent sidereal time, Coriolis parameter, inertial period, Foucault rate and Sun altitude.
- Geodetic zenith direction in CIRS and GCRS.

## Methods

| Quantity | Method |
|---|---|
| Earth Rotation Angle, GMST | IERS Conventions (2010), Eqs. 5.15 and 5.32 |
| Nutation | IAU 2006/2000A, derived from SOFA routines |
| Sun position | VSOP87A with light time and aberration |
| TDB − TT | Derived from SOFA `iauDtdb`, geocentric |
| Sub-daily terms | Ray et al. (1994); IERS TN 36, Tables 5.1a and 5.1b |
| Zonal tides in LOD | Derived from IERS `RG_ZONT2` |
| Wobble decomposition | Least squares: mean, drift, 365.25 d and 433 d terms |

## Verification

Checks made during development:

- Solar direction against ERFA, 2026–2050: RMS 0.025″, maximum 0.042″.
- ERA, GMST and GAST against ERFA: within 0.001″ at one test epoch.
- Nutation and equation of the equinoxes against SOFA test values (MJD 53736).
- Zonal tide, ocean tide and libration terms against the IERS Fortran test cases and coefficients.

These are spot checks, not an independent validation. Do not use this application for navigation, surveying or other operational purposes.

## Data sources

| Data | Source | Update |
|---|---|---|
| UT1−UTC, polar motion | IERS Bulletin A (`ser7.dat`) | Automatic |
| LOD excitation | ESMGFZ, GFZ Potsdam | Automatic |
| Observed pole series, *dX, dY* | IERS EOP C04 | Embedded, to 30 November 2026 |
| Coastlines, borders, places, time zones | Natural Earth | Static |
| Sea floor names | GEBCO-derived files (provenance not yet verified) | Static |
| Day imagery | NASA Blue Marble Next Generation, August 2004 | Static |
| Night lights | NASA Black Marble 2016 | Static |
| Relief | NOAA ETOPO 2022 | Static |

A GitHub Actions workflow checks the automatic sources daily.

## Limitations

- The Earth is drawn as a sphere. Polar motion is reported but not applied to the drawing.
- TT is taken as UTC + 69.184 s.
- The clock comes from the device and is corrected against Cloudflare server time only when online.
- Local times rely on representative time zones and may be wrong in some regions. Zone boundaries date from 2012.
- Wobble values after the last C04 epoch are extrapolations and are not an IERS product.
- Length of day excitation is an anomaly without tides, not the observed LOD.
- Night lights are a 2016 composite. Twilight colours are artistic, not a scattering simulation.

## Repository layout

```
index.html              interface and refreshed EOP/EAM tables
js/                     application code
data/                   coastline, names, time zones, pole series, masks
tiles/day, tiles/night  72 image tiles each
icons/                  application icons
sw.js                   offline cache
refresh.py              data update, run by GitHub Actions
```

## Run locally

```
python -m http.server 8000
```

Then open `http://127.0.0.1:8000`. Opening `index.html` directly from disk is not supported.

## Releasing changes

- Code or data in `js/` or `data/` changed: increase `VERSION_NUM` in `sw.js`.
- Images changed: increase both `IMG_NUM` and `VERSION_NUM`.

## Attribution

Routines derived from IAU SOFA and IERS software have been rewritten in JavaScript. They are **not** SOFA or IERS software and are not endorsed by either organisation. The licence notices in the source code must be kept intact.
