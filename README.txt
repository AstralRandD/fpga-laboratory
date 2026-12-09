ASTRAL ENGINEERING — TECHNICAL BULLETIN No. 25
VIRTUAL FPGA LABORATORY V03 — 28 November 2026

INSTALLATION
Extract the entire FPGA_V03 folder into a new V03 development directory.
Open index.html in a modern browser (Edge, Chrome, Firefox). Choose Experiment
016 — Virtual HDMI receiver. Alternatively open hdmi.html directly. Both HTML
files include their own CSS and JavaScript; no internet or installation needed.
Keep V01 and V02 separate. The original V02 experiments 001 and 002 remain
available through index.html; only navigation, release label and CSS were changed.
The HDMI receiver has been numbered 016 so the planned 003–015 sequence is intact.

FIRST EXPERIMENT
1. Restart. Press Pixel clock to sample the first pixel, at address zero.
2. Inspect RGB, the individual 8-bit channels, X, Y, DE and write address.
3. Finish line, then observe 24 clocks, 16 valid pixels, next position (0,1).
4. Restart; press Pixel clock 16 times. At the 17th clock DE goes low.
   HSYNC goes high for x=18,19,20. Blanking does not write the store.
5. Finish frame: 384 clocks, 192 valid pixels, one complete frame.
6. Switch RGB/monochrome, choose colour bars or ramp and repeat.
7. Compare 576p50, 720p50 and 1080p50 in the bandwidth analyser.
   For 720p50: 74.25 MHz, 222.750 MB/s nominal parallel RGB bus capacity,
   138.240 MB/s average active RGB, 46.080 MB/s average active monochrome.
   During active video, the instantaneous monochrome rate is 74.25 MB/s.
8. Run/pause at a suitable playback speed; inspect the most recent 24 clocks.
   The notebook includes additional exercises and text export.

MODEL CONVENTIONS / LIMITATIONS
The miniature image is 16x12 active, 24x16 total, 1 MHz ideal clock. Horizontal
active 0–15, front porch 16–17, sync 18–20, back porch 21–23. Vertical active
0–11, front porch 12, sync 13, back porch 14–15. Both syncs positive for this
illustration; not the timing or polarity of any particular HDMI format.
The real format selector only changes the analytical bandwidth calculations.
RGB during blanking is arbitrary in real systems; this model sets it to zero.
The browser captures RGB into an array and derives Y for display so that the
view can switch instantly; a real mono store would only retain one byte/pixel.
Unwritten pixels appear dark blue. Each new frame overwrites the prior frame.
The scope uses ideal sampled periods; no propagation delays, setup/hold or
metastability model. In RTL, registered write data/enable feed a synchronous
RAM on the following edge; UI displays the logical write immediately.
The illustrative RTL assumes the counters align with the source on reset.
It does NOT acquire or recover synchronization from HSYNC/VSYNC, nor decode
HDMI TMDS, configure ADV7611, implement CDC/FIFO, or operate physical memory.
No physical HDMI input or actual performance measurements are provided.

SOURCE AND VERIFICATION
Editable sources: hdmi.template.html, hdmi.css, hdmi-model.js, hdmi.js.
Build standalone hdmi.html with node build_hdmi.js; node build.js builds index.
Original V02 sources, RTL and tests are retained; see README_V02.txt.
New RTL: rtl/hdmi_capture.v. Run node tests/test_hdmi.js for model checks/vectors.
If Icarus Verilog is available, from this folder:
  iverilog -g2012 -o hdmi_test rtl/hdmi_capture.v tests/tb_hdmi.v
  vvp hdmi_test
Independent RTL compilation/simulation and hardware verification remain pending.
See TEST_REPORT.txt for actual verification performed.
