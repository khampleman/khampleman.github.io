import p5 from 'p5';

export const placeholderSketch = (p: p5, stateRef: React.MutableRefObject<Record<string, number>>) => {
  p.setup = () => {
    p.createCanvas(400, 300);
  };

  p.draw = () => {
    p.background(220); // Light gray background
    
    // Read the dummyValue from stateRef
    const dummyValue = stateRef.current['dummyValue'] || 50;

    // Display placeholder text
    p.fill(50);
    p.noStroke();
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(20);
    p.text("Simulation Placeholder", p.width / 2, p.height / 2 - 20);
    
    // Display the dummy value
    p.textSize(16);
    p.text(`dummyValue: ${dummyValue}`, p.width / 2, p.height / 2 + 20);
  };
};
