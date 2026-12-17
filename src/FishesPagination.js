import Fish from './Fish.js';
import FishNotFound from './FishNotFound.js';
import fishArray from './data.js';
import React, {useState, useEffect} from "react";

export default function FishesPagination(){
    //takes in the fishList info from fishs.js and creates a fish component for each fish in list!
    // State for current fish group page
    const [fishPage, setFishPage] = useState(0);

    //useEffect to change the number of photos displayed based on screen
    const [width, setWidth]= useState(window.innerWidth);
    const [imagesPerPage, setImagesPerPage] = useState(8);

    //use effect for the window addEventListener/clean up:
    function handleResize(){
        setWidth(window.innerWidth); //update the window size based on new value
    }

    useEffect(()=>{ 
        window.addEventListener("resize", handleResize);
        handleResize();

        //clean up eventListener
        return () => {
            window.removeEventListener("resize", handleResize);
          };
    }, []);

    useEffect(() => {
      setFishPage(0);
    }, [imagesPerPage, width]);

    //when width changes, will check/change the number of images per page if needed
    useEffect(()=> {
        if (width<462){
            setImagesPerPage(12); //will prevent the navdot overflow into menu option
        }
        else if (width<1120){
            setImagesPerPage(6);
        }
        else {
            setImagesPerPage(8);
        }
    }, [width]);

    const filteredFishArray = width < 462 ? fishArray.filter(fish => fish.status === "found"): fishArray;
    const sortedFishArray = [...filteredFishArray].sort((a, b) => {
        return (b.status === "found") - (a.status === "found");
    });

    //for paging display
    const startIndex = fishPage * imagesPerPage;
    const endIndex = startIndex + imagesPerPage;
    const displayedImages = sortedFishArray.slice(startIndex, endIndex);

    //get the total number of pages- round up the length of array/images per page:
    const totalPages = Math.ceil(filteredFishArray.length/imagesPerPage);
    

    //function to generate proper number of dots:
    function generateNavDots(){
        const dots = [];
        for (let index = 0; index < totalPages; index++) {
            //add active class to existing className if index matches current fishPage value
            //if current fishPage, have fish filled in with whitesmoke, else will be outline in green color
            dots.push(
                <div
                    key={index}
                    className={`page-selection ${index === fishPage ? 'active' : ''}`}
                    onClick={() => setFishPage(index)}
                    style={{ cursor: 'pointer', padding: '5px' }}
                >
                    <ion-icon name={index === fishPage ? "fish" : "fish-outline"} style={{color: index === fishPage ? "whitesmoke": "#a4dda2"}}></ion-icon>
                </div>
            );
        }
        return dots;
    }
    
    //return function will pass in fishArray and create a Fish component for each fish entry
    return(
        <div className="fishes-container">
            <div className="title"><h1>Sea Creatures</h1></div>
            <div className="fish-list">
                {displayedImages.map(function(fish, index){
                  if (fish.status === "found"){
                    return <Fish key={index} name={fish.name} imageUrl={fish.imageUrl} description={fish.description} />
                  }
                  else{
                    return <FishNotFound key={index} name={fish.name} imageUrl={fish.imageUrl} />
                  }
                })}
            </div>
            <div className="image-navigation" id="fish-nav">
                {generateNavDots()}
            </div>
        </div>
    );
}
