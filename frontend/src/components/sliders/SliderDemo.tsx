import { RangeSlider } from './RangeSlider';
import { Slider } from './Slider';

export function SliderDemo() {
  return (
    <section className="component-demo" aria-labelledby="slider-demo-title">
      <h2 id="slider-demo-title">Slider / range slider</h2>
      <div className="slider-demo-grid">
        <Slider
          label="Volume"
          defaultValue={65}
          formatValue={(value) => `${value}%`}
          marks={[{ value: 0, label: 'Mute' }, { value: 50, label: '50%' }, { value: 100, label: 'Max' }]}
        />
        <RangeSlider label="Budget range" min={0} max={5000} step={100} defaultValue={[1000, 3500]} formatValue={(value) => `£${value.toLocaleString()}`} />
      </div>
    </section>
  );
}
