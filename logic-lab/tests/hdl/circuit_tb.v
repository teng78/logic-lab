`timescale 1ns/1ps
module circuit_tb;
  integer i, j, k, errors, vectors, cycles;
  reg clk, rst, good, bad, start, ready, valid;
  reg [7:0] a;
  reg [2:0] b;
  reg [3:0] x,z;
  reg sel;
  wire [7:0] shift2, shift3, onehot;
  wire [1:0] c1, c2, c3;
  wire g, f, p, odd;
  wire [3:0] r;
  wire [6:0] seg;
  wire taken, req, take, req2, take2;
  reg [7:0] expected;
  reg [1:0] ones;
  wire v_sensor, prev_sensor, alarm_sensor;
  reg first_vote, second_vote;
  sensor_alarm detector(clk, rst, b[2], b[1], b[0], v_sensor, prev_sensor, alarm_sensor);

  LeftBy2Bits left2(a, b[1:0], shift2);
  LeftBy3Bits left3(a, b, shift3);
  parity3 parity(b, odd);
  CountFor count1(b, c1);
  CountCase count2(b, c2);
  CountFA count3(b, c3);
  mux_views mux(b[0],b[1],b[2],g,f,p);
  choose4 pair(x,z,sel,r);
  display_demo display_unit(b, x, onehot, seg);
  SaturatingCounter counter(clk,rst,good,bad,taken);
  reader sync_reader(clk,rst,start,ready,valid,req,take);
  MemoryAccessUnit async_reader(clk,rst,start,ready,valid,req2,take2);

  integer level, phase;
  task tick;
    begin
      #2;
      if (rst) begin
        level = 0;
        phase = 0;
      end else begin
        if (good && level < 7) level = level + 1;
        if (bad && level > 0) level = level - 1;
        case (phase)
          0: if (start) phase = 1;
          1: if (ready) phase = 2;
          2: if (valid) phase = 0;
        endcase
      end
      clk = 1; #2;
      if (counter.count !== level[2:0] || taken !== (level >= 4))
        errors = errors + 1;
      if (req !== (phase==1) || take !== (phase==2) ||
          req2 !== req || take2 !== take)
        errors = errors + 1;
      clk = 0;
      cycles = cycles + 1;
    end
  endtask

  initial begin
    errors = 0;
    cycles = 0;
    vectors = 0;
    clk = 0;
    {good,bad,start,ready,valid} = 0;
    rst = 1;
    tick;
    rst = 0;
    for (i=0; i<2048; i=i+1) begin
      {a,b}=i; #1;
      expected = a << b;
      if (shift3 !== expected) errors=errors+1;
      expected = a << b[1:0];
      if (shift2 !== expected) errors=errors+1;
      vectors=vectors+1;
    end
    for (i=0; i<8; i=i+1) begin
      b=i; #1;
      ones = {1'b0,b[0]} + b[1] + b[2];
      if (odd !== ones[0] || c1 !== ones || c2 !== ones || c3 !== ones)
        errors=errors+1;
      if ({g,f,p} !== {3{b[2] ? b[1] : b[0]}}) errors=errors+1;
      vectors=vectors+1;
    end
    for (i=0; i<512; i=i+1) begin
      {x,z,sel}=i; #1;
      if (r !== (sel ? z : x)) errors=errors+1;
      vectors=vectors+1;
    end
    for (i=0; i<128; i=i+1) begin
      {b,x}=i; #1;
      if (onehot !== (8'b1 << b)) errors=errors+1;
      if (seg !== (x==0 ? 7'b1111110 : x==1 ? 7'b0110000 : 7'b0))
        errors=errors+1;
      vectors=vectors+1;
    end
    // Mutually exclusive feedback, both saturation limits and a hold at each level.
    for (i=0; i<2; i=i+1) begin
      for (j=0; j<10; j=j+1) begin
        good=(i==0); bad=(i==1); tick;
        good=0; bad=0; tick;
      end
    end
    // All three-cycle request / ready / data sequences, including premature signals.
    for (k=0; k<512; k=k+1) begin
      rst=1; tick;
      rst=0;
      for (j=0; j<3; j=j+1) begin
        {start,ready,valid}=k>>(3*j); tick;
      end
    end
    // Before the next clock, only the asynchronous reader should see reset.
    rst=1; tick;
    rst=0; {start,ready,valid}=3'b100; good=1; tick;
    rst=1; #1;
    if ({req,req2,counter.count} !== 5'b10000) errors=errors+1;
    tick;
    // Verify two consecutive votes for every pair of three-bit inputs.
    good=0; bad=0; {start,ready,valid}=0;
    for (i=0; i<8; i=i+1) begin
      for(j=0;j<8;j=j+1) begin
        rst=1; tick;
        if ({prev_sensor,alarm_sensor} !== 2'b00) errors=errors+1;
        rst=0; b=i; first_vote=(i==3 || i>=5); tick;
        if ({v_sensor,prev_sensor,alarm_sensor} !== {first_vote,first_vote,1'b0}) errors=errors+1;
        b=j; second_vote=(j==3 || j>=5); tick;
        if ({v_sensor,prev_sensor,alarm_sensor} !== {second_vote,second_vote,(first_vote & second_vote)}) errors=errors+1;
      end
    end
    $display("LOGIC_LAB vectors=%0d clocks=%0d errors=%0d", vectors,cycles,errors);
    $finish;
  end
endmodule
