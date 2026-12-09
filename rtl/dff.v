// Experiment 001: one-bit D-type flip-flop.
// Async active-high reset; rising-edge capture.
module dff (
    input wire clk, rst, d,
    output reg q
);
    always @(posedge clk or posedge rst)
        if (rst)
            q <= 1'b0;
        else
            q <= d;
endmodule
