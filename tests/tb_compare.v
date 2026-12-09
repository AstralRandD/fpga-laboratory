`timescale 1ns/1ps
// Run from the V02 root. Compare actual RTL against JS model vectors.
module tb_compare;
    reg clk, rst, en;
    reg [7:0] d;
    wire q1;
    wire [7:0] q8;
    integer fd, n, count, errors;
    reg vc, vr, ve, expected1;
    reg [7:0] vd, expected8;
    dff u1(.clk(clk), .rst(rst), .d(d[0]), .q(q1));
    register8 u8(.clk(clk), .rst(rst), .en(en), .d(d), .q(q8));
    initial begin
        clk=0; rst=0; en=1; d=0; count=0; errors=0;
        fd=$fopen("tests/vectors.txt", "r");
        if (fd==0) $fatal(1, "Cannot open tests/vectors.txt");
        // Each row is one settled input/clock event. Allow NBA settling.
        #1;
        while (!$feof(fd)) begin
            n=$fscanf(fd,"%d %d %d %h %d %h\n",vc,vr,ve,vd,expected1,expected8);
            if (n==6) begin
                d=vd; en=ve; rst=vr; clk=vc;
                #5;
                count=count+1;
                if (q1 !== expected1 || q8 !== expected8) begin
                    $display("Mismatch row %0d: Q1=%h expected=%h Q8=%h expected=%h",count,q1,expected1,q8,expected8);
                    errors=errors+1;
                end
            end else if (!$feof(fd)) $fatal(1,"Malformed vector after row %0d",count);
        end
        $fclose(fd);
        if (count != 4610) $fatal(1,"Unexpected vector count: %0d",count);
        if (errors!=0) $fatal(1,"FAIL: %0d errors in %0d vectors",errors,count);
        $display("PASS: RTL agrees with JS model for %0d vectors",count);
        $finish;
    end
endmodule
