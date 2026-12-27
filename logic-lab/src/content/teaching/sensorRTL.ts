export const sensorRTL = `module sensor_alarm(
  input clk, rst, a, b, c,
  output vote,
  output reg prev, alarm
);
  assign vote = (a & b) | (a & c) | (b & c);
  always @(posedge clk) begin
    if (rst) begin
      prev  <= 1'b0;
      alarm <= 1'b0;
    end else begin
      prev  <= vote;
      alarm <= prev & vote;
    end
  end
endmodule`
