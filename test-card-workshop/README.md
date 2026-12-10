# Astral FPGA Test Card Workshop — V0.1

A standalone, self-contained browser demonstration for designing a 1280 × 720 test card and **generating synthesizable Verilog live**.

**Launch:** https://astralrandd.github.io/fpga-laboratory/test-card-workshop/

The entire workshop is in [index.html](index.html), and can also be opened locally without internet access.

## Features

- Four starting test-card presets: Astral classic, geometry, colour/greyscale and minimal reference.
- Switchable circle, resolution grid, centre crosshair, colour bars, eight-step greyscale and custom lettering.
- Adjustable grid pitch, circle radius, line thickness, text size and foreground/background colours.
- Live picture preview and educational raster-scan overlay.
- Automatically updated Verilog, visible under the preview.
- **Download Verilog** as `testpattern.v`, copy to clipboard, or save settings as JSON.

## Using the output with Tang Primer 20K

1. Begin with a **copy** of the known-working Gowin HDMI project in `AstralRandD/Tang-Primer-20K`.
2. Download the generated `testpattern.v`.
3. Replace `src/testpattern.v` in that copy of the project.
4. Open the `dk_video.gprj` project in Gowin.
5. Re-run synthesis, place-and-route and timing checks; only then program the FPGA.

The generated module keeps the exact `testpattern` port interface expected by the Sipeed `video_top.v` (pixel clock, active-low reset, I_mode, colour inputs, horizontal/vertical timing and 24-bit RGB outputs).

**Scope of this prototype:** 1280 × 720 active-area geometry, as used by the current HDMI demonstration. `video_top.v` is responsible for the total 1650 × 750 raster, pixel clock and TMDS encoder. This workshop does not yet generate 405-line television timing or composite video.

**Verification:** JavaScript syntax and default page execution were checked, and the generated module was inspected against the original port interface. Synthesis, resource use, timing closure and hardware output have **not yet been verified**. Preview rendering is illustrative, particularly for circle rasterisation. The raster-scan overlay is not an electrical simulation.

Generated source uses parameter-derived constant geometry and 5 × 7 lettering masks. The actual amount of hardware used by the circle's squared-distance comparison will need checking in Gowin.

Astral Engineering / Aarduark Project / 10 December 2026.
