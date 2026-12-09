ASTRAL ENGINEERING — TECHNICAL BULLETIN No. 25
VIRTUAL FPGA LABORATORY — V02
Experimental release • 28 November 2026

INSTALLATION
Extract the entire ZIP into a new V02 folder. Open index.html in Edge,
Chrome or another modern browser. The HTML is self-contained; no server,
Internet connection, installation or FPGA hardware is required.
Keep V01 separately. Do not overwrite it.

EXPERIMENTS
001 — D-type flip-flop (retained, with a calibrated timing analyser).
002 — Eight-bit register with active-high asynchronous reset and synchronous
      clock enable. Functional and expanded views are provided.
Select an experiment in the left-hand column. Each change restarts the model.
Use the bit buttons or enter binary, hexadecimal or decimal data, committing
with Enter or by leaving the input field. Click a signal to inspect it.

CLOCKS AND TIMING
Clock pulse applies a rising and falling edge (if initially high, first finish
that half-cycle). Half cycle advances to the next edge. Playback speed is
independent of model clock frequency; changing model frequency restarts the
experiment. The ideal clock has a 50% duty cycle. Input edits first occur at
one quarter-period after the last edge; further edits are placed halfway to
the next edge, up to finite resolution. The scope displays eight periods and
only the elapsed portion of the waveform. No physical setup/hold, propagation,
metastability or glitches are modelled. Q starts at zero by assumption;
assert reset to initialise real RTL. The highlighted Verilog is the last
modelled reset/capture/hold decision, not a running RTL debugger.

A FIRST BANDWIDTH EXPERIMENT (002)
At 10 MHz, enter A5 and clock once. Disable EN, enter 3C and clock again:
Q holds A5. Enable EN and clock once more. Q becomes 3C. Two out of three
rising edges accepted data: nominal capacity 10 MB/s, acceptance 66.7%,
estimated effective rate 6.667 MB/s. Enter 8 MB/s as a required rate to see
that it exceeds the effective estimate despite being below nominal capacity.
Bandwidth is payload capacity, not toggling activity or measured hardware
throughput. Required rate is a design target; no stream/FIFO is simulated yet.

NOTEBOOK
Each experiment has theory, procedure and a verification note. My notes are
kept only while the page is open. Export a text record before closing.

FILES
index.html             Self-contained application (open this).
index.template.html    Editable layout; not the standalone release entry.
style.css, app.js      Editable presentation and controller.
model.js               Independent deterministic behavioural model.
build.js               Optional Node.js build of self-contained index.html.
rtl/                   Verilog source for both experiments.
tests/                 JS regression, shared vectors, RTL comparison bench.
TEST_REPORT.txt        What has and has not been verified.

OPTIONAL DEVELOPER COMMANDS (from the extracted FPGA_V02 directory)
  node build.js
  node tests/test_model.js
  iverilog -g2012 -s tb_compare -o compare.vvp rtl/dff.v rtl/register8.v tests/tb_compare.v
  vvp compare.vvp
The final two commands require Icarus Verilog installed separately. The bench
reads tests/vectors.txt and compares both real RTL outputs with model outputs.
No FPGA constraints or board-specific synthesis is included in this release.
