`timescale 1ns/1ps
module tb_hdmi;
    reg clk=0, rst=0, de=0;
    reg [7:0] r=0,g=0,b=0;
    wire [4:0] x; wire [3:0] y;
    wire wr_en; wire [7:0] wr_addr,mono; wire [23:0] rgb;
    hdmi_capture dut(clk,rst,de,r,g,b,x,y,wr_en,wr_addr,rgb,mono);
    integer fd,n,i=0,ir,id,rr,gg,bb,ex,ey,ew,ea,ergb,em;
    initial begin
        fd=$fopen("tests/hdmi_vectors.txt","r");
        if (!fd) $fatal(1,"Cannot open vectors");
        while (!$feof(fd)) begin
            n=$fscanf(fd,"%d %d %d %d %d %d %d %d %d %d %d\n",ir,id,rr,gg,bb,ex,ey,ew,ea,ergb,em);
            if (n==11) begin
                clk=0; rst=ir; de=id; r=rr; g=gg; b=bb;
                #5; clk=1; #5;
                if (x!==ex[4:0] || y!==ey[3:0] || wr_en!==ew[0] || wr_addr!==ea[7:0] || rgb!==ergb[23:0] || mono!==em[7:0])
                    $fatal(1,"Mismatch at vector %0d",i);
                i=i+1;
            end else if (n!=-1) $fatal(1,"Malformed vector");
        end
        $display("PASS %0d HDMI vectors",i); $finish;
    end
endmodule
