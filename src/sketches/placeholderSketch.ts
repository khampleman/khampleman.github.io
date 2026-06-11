import p5 from 'p5';

export const placeholderSketch = (p: p5, stateRef: React.MutableRefObject<Record<string, number>>) => {
  p.setup = () => {
    p.createCanvas(1600, 800);
  };

  p.draw = () => {
    p.background('#FAFAFA'); // Match the sandbox wrapper background

    // Read the dummyValue from stateRef
    const dummyValue = stateRef.current['dummyValue'] || 50;

    // Display placeholder text
    p.fill(50);
    p.noStroke();
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(80);
    p.text("Simulation Placeholder", p.width / 2, p.height / 2 - 80);

    // Display the dummy value
    p.textSize(64);
    p.text(`dummyValue: ${dummyValue}`, p.width / 2, p.height / 2 + 80);
  };
};
