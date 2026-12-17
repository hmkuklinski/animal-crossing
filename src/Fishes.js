
import Fish from './Fish.js';
import FishNotFound from './FishNotFound.js';
import fishArray from './data.js';

export default function Fishes() {

  // Separate fish based on their status
  const foundFish = fishArray.filter(fish => fish.status === "found");
  const notFoundFish = fishArray.filter(fish => fish.status !== "found");

  return (
    <div className="fishes-container">
        <div className="title">
            <h1>Sea Creatures</h1>
        </div>

        <div className="fish-section">
            <div className="fish-list">
              {foundFish.map(fish => (
                <Fish key={fish.name} name={fish.name} imageUrl={fish.imageUrl} description={fish.description} />
              ))}
            </div>
        </div>

        <div className="fish-section">
            <div className="fish-list">
              {notFoundFish.map(fish => (
                <FishNotFound key={fish.name} name={fish.name} imageUrl={fish.imageUrl} />
              ))}
            </div>
        </div>
    </div>
  );
}
