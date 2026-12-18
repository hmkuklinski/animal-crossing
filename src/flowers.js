import Flower from "./flower";
import allFlowers from "./flowerData";

export default function Flowers(){
    return (
        <div className="container">
            <div className="title"><h1>My Flowers</h1></div>
            <div className="all-flowers">
            {allFlowers.map((flowers, index) => (
                <div key={index} className="flower-group">
                    <div className="flower-title">
                        <h2>{flowers.flowerGroup}</h2>
                    </div>
                    <div className="flowers">
                        {flowers.data.map((flower, flowerIndex) => (
                            <Flower key={flowerIndex} flowerData={flower} />
                        ))}
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
}