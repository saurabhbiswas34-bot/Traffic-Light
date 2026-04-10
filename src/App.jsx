import TrafficLight from './TrafficLight';
import './App.css';

const config = {
  red: {
    backgroundColor: 'red',
    duration: 4000,
    next: 'green',
  },
  yellow: {
    backgroundColor: 'yellow',
    duration: 1000,
    next: 'red',
  },
  green: {
    backgroundColor: 'green',
    duration: 3000,
    next: 'yellow',
  },
};

export default function App() {
  return (
    <main className="wrapper">
      <h1>Pedestrian Traffic Light</h1>
      <TrafficLight config={config} initialColor="red" />
      
    </main>
  );
}
