# Astral Virtual FPGA Laboratory V03

Astral Engineering · Technical Bulletin No. 25

[Open the FPGA Laboratory](https://astralrandd.github.io/fpga-laboratory/)

V03 contains an interactive D-type flip-flop, an eight-bit register and a virtual HDMI receiver. Open `index.html` in a browser to run the lab locally. Both simulator pages are self-contained.

- `index.template.html`, `app.js`, `model.js` and `style.css` contain the editable main lab.
- `hdmi.template.html`, `hdmi.js`, `hdmi-model.js` and `hdmi.css` contain the HDMI receiver experiment.
- `rtl/` contains Verilog models and `tests/` contains JavaScript tests, comparison vectors and Verilog testbenches.
- `README.txt` and `TEST_REPORT.txt` preserve the original V03 instructions and test record.

Regenerate the browser pages with `node build.js` and `node build_hdmi.js`. Run the JavaScript tests with `node tests/test_model.js` and `node tests/test_hdmi.js`.

## FPGA Test Card Workshop (new)

[Open the interactive Test Card Workshop](https://astralrandd.github.io/fpga-laboratory/test-card-workshop/) — design a 720p card, inspect the preview and generate a drop-in Tang Primer 20K `testpattern.v` file automatically. Source and usage notes are in [`test-card-workshop/`](test-card-workshop/).
