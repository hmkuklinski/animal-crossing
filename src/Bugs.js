import {React} from "react";
import bugArray from "./bugData";
import Bug from "./Bug";
import FishNotFound from "./FishNotFound";

export default function Bugs(){

    const foundBugs = bugArray.filter(bug => bug.status === "found");
    const notFoundBugs = bugArray.filter(bug => bug.status !== "found");

    return(
        <div className="bugs-container">
            <div className="title">
                <h1>Bugs</h1>
            </div>
    
            <div className="bug-list">
                {foundBugs.map(bug=> (
                    <Bug key={bug.name} name={bug.name} imgSrc={bug.imgSrc} />
                ))}
            </div>
            <div className="bug-list">
                {notFoundBugs.map(bug=> (
                    <FishNotFound key={bug.name} name={bug.name} imageUrl={bug.imgSrc} />
                ))}
            </div>
        </div>
    )
}

