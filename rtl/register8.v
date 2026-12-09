// Experiment 002: eight-bit parallel register.
// Async active-high reset; synchronous enable.
module register8 (
    input wire clk, rst, en,
    input wire [7:0] d,
    output reg [7:0] q
);
    always @(posedge clk or posedge rst)
        if (rst)
            q <= 8'b0;
        else if (en)
            q <= d;
        // Otherwise retain the previous value.
endmodule
