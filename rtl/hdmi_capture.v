// Experiment 016: educational parallel RGB capture, NOT an HDMI PHY.
// Fixed miniature timing: 16x12 active, 24x16 total; source aligned to reset.
// x,y identify the sample at the next rising edge. Output is registered.
// A real receiver needs sync acquisition, input timing constraints and CDC.
module hdmi_capture (
    input wire pclk, rst, de,
    input wire [7:0] r, g, b,
    output reg [4:0] x,
    output reg [3:0] y,
    output reg wr_en,
    output reg [7:0] wr_addr,
    output reg [23:0] rgb,
    output reg [7:0] mono
);
    wire [15:0] sum = 16'd77*r + 16'd150*g + 16'd29*b;
    always @(posedge pclk or posedge rst) begin
        if (rst) begin
            x <= 0; y <= 0; wr_en <= 0;
            wr_addr <= 0; rgb <= 0; mono <= 0;
        end else begin
            wr_en <= de && x < 16 && y < 12;
            if (de && x < 16 && y < 12) begin
                wr_addr <= {y, x[3:0]};
                rgb <= {r,g,b};
                mono <= sum[15:8];
            end
            if (x == 23) begin
                x <= 0;
                y <= (y == 15) ? 0 : y + 1'b1;
            end else x <= x + 1'b1;
        end
    end
endmodule
