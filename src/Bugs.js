import {React, useState} from "react";
import BugList from "./BugList.js";

export default function Bugs(){
    const baseDir = "/bugs/";
    const bugArray =[
        {
            name: "Common Butterfly",
            imgSrc: baseDir + "common-butterfly.png"
        },
        {
            name: "Yellow Butterfly",
            imgSrc: baseDir + "yellow-butterfly.png"
        },
        {
            name: "Tiger Butterfly",
            imgSrc: baseDir + "tiger-butterfly.png"
        },
        {
            name: "Great Purple Emperor",
            imgSrc: baseDir + "great-purple-emperor.png"
        },
        {
            name: "Darner Dragonfly",
            imgSrc: baseDir + "darner-dragonfly.png"
        },
        {
            name: "Grasshopper",
            imgSrc: baseDir + "grasshopper.png"
        },
        {
            name: "Ladybug",
            imgSrc: baseDir + "ladybug.png"
        },
        {
            name: "Mantis",
            imgSrc: baseDir + "mantis.png"
        },
        {
            name: "Long Locus",
            imgSrc: baseDir + "long-locus.png"
        },
        {
            name: "Cockroach",
            imgSrc: baseDir + "cockroach.png"
        },
        {
            name: "Wasp",
            imgSrc: baseDir + "wasp.png"
        },
        {
            name: "Firefly",
            imgSrc: baseDir + "firefly.png"
        },
        {
            name: "Citrus Long Horned Beetle",
            imgSrc: baseDir + "citrus-long-horned-beetle.png"
        },
        {
            name: "PondSkater",
            imgSrc: baseDir + "pondskater.png"
        },
        {
            name: "Pill Bug",
            imgSrc: baseDir + "pillbug.png"
        },
        {
            name: "Ant",
            imgSrc: baseDir + "ant.png"
        },
        {
            name: "Mosquito",
            imgSrc: baseDir + "mosquito.png"
        },
        {
            name: "Spider",
            imgSrc: baseDir + "spider.png"
        },
        {
            name:"Orchid Mantis",
            imgSrc: baseDir + "orchid-mantis.png"
        },
        {
            name: "Horned Elephant",
            imgSrc: baseDir + "horned-elephant.png"
        },
        {
            name: "Rajah Brooke's Birdwing",
            imgSrc: baseDir + "rajah-brookes-birdwing.png"
        },
        {
            name: "Tiger Beetle",
            imgSrc: baseDir + "tiger-beetle.png"
        },
        {
            name: "Paper kite butterfly",
            imgSrc: baseDir + "paper-kite-butterfly.png"
        },
        {
            name: "Man faced Stink Bug",
            imgSrc: baseDir + "man-faced-stinkbug.png"
        },
        {
            name: "Common Bluebottle",
            imgSrc: baseDir + "common-bluebottle.png"
        },
        {
            name: "Horned Dynastid",
            imgSrc: baseDir + "horned-dynastid.png"
        },
        {
            name: "Giant Stag",
            imgSrc: baseDir + "giant-stag.png"
        },
        {
            name: "Bagworm",
            imgSrc: baseDir + "bagworm.png"
        },
        {
            name: "Stinkbug",
            imgSrc: baseDir + "stinkbug.png"
        },
        {
            name: "Dung Beetle",
            imgSrc: baseDir + "dung-beetle.png"
        },
        {
            name: "Monach Butterfly",
            imgSrc: baseDir + "monarch-butterfly.png"
        },
        {
            name: "Moth",
            imgSrc: baseDir + "moth.png"
        },
        {
            name: "Lantern Fly",
            imgSrc: baseDir + "lantern-fly.png"
        },
        {
            name: "Walking Stick",
            imgSrc: baseDir + "walking-stick.png"
        },
        {
            name: "Tarantula",
            imgSrc: baseDir + "tarantula.png"
        },
    ];

    const [bugData, setBugData]= useState(bugArray);

    return(
        <div>
            <div className="title"><h1>Bugs</h1></div>
            <BugList  bugInfo={bugData} />
        </div>
        
    )
}

