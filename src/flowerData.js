//will have all the necessary elements for each color rose- type, image link, alternate description, count of how many I have on my island
const rosesData= [
    {type: "red rose", imageSrc: "/flowers/red-roses.png", count: 41, alt:"red rose"},
    {type: "pink rose", imageSrc: "/flowers/pink-roses.png", count: 19 , alt:"pink rose"},
    {type: "white rose", imageSrc: "/flowers/white-roses.png", count: 12, alt:"white rose"},
    {type: "yellow rose", imageSrc: "/flowers/yellow-roses.png", count: 16, alt:" yellow rose"},
    {type: "blue rose", imageSrc: "/flowers/blue-roses.png", count: 10 , alt:"blue rose"},
    {type: "purple rose", imageSrc: "/flowers/purple-roses.png", count: 7, alt:"purple rose"},
    {type: "black rose", imageSrc: "/flowers/black-roses.png", count: 7, alt:"rose"},
    {type: "gold rose", imageSrc: "/flowers/gold-roses.png", count: 1, alt:"gold rose"},
    {type: "orange rose", imageSrc:"/flowers/orange-roses.png", count: 0, alt: "orange rose"}
    
];

const windflowerData=[
    {type:"white windflower", imageSrc: "/flowers/white-windflowers.png", count: 4, alt:"white windflower" },
    {type:"orange windflower", imageSrc: "/flowers/orange-windflowers.png", count: 6, alt: "orange windflower"},
    {type:"red windflower", imageSrc: "/flowers/red-windflowers.png", count: 3, alt: "red windflower"},
    {type:"blue windflower", imageSrc: "/flowers/blue-windflowers.jpg", count: 1, alt: "blue windflower"},
    {type:"pink windflower", imageSrc: "/flowers/pink-windflowers.png", count: 2, alt: "pink windflower"},
    {type:"purple windflower", imageSrc: "/flowers/purple-windflowers.png", count: 0, alt: "purple windflower"}
];

const tulipData =[
    {type:"white tulip", imageSrc: "/flowers/white-tulips.png", count: 8, alt: "white tulip"},
    {type:"red tulip", imageSrc: "/flowers/red-tulips.png", count: 0, alt: "red tulip"},
    {type:"black tulip", imageSrc: "/flowers/black-tulips.png", count: 0, alt: "black tulip"},
    {type:"yellow tulip", imageSrc: "/flowers/yellow-tulips.png", count: 0, alt: "yellow tulip"},
    {type:"purple tulip", imageSrc: "/flowers/purple-tulips.png", count: 0, alt: "purple tulip"},
    {type:"pink tulip", imageSrc: "/flowers/pink-tulips.png", count: 0, alt: "pink tulip"},
    {type:"orange tulip", imageSrc: "/flowers/orange-tulips.png", count: 0, alt: "orange tulip"}
];

const pansyData=[
    {type:"blue pansy", imageSrc:"/flowers/blue-pansies.png", count: 2, alt:"blue pansy"},
    {type:"orange pansy", imageSrc:"/flowers/orange-pansies.png", count: 8, alt:"orange pansy"},
    {type:"purple pansy", imageSrc:"/flowers/purple-pansies.png", count: 0, alt:"purple pansy"},
    {type:"red pansy", imageSrc:"/flowers/red-pansies.png", count: 22, alt:"red pansy"},
    {type:"white pansy", imageSrc:"/flowers/white-pansies.png", count: 10, alt:"white pansy"},
    {type:"yellow pansies", imageSrc:"/flowers/yellow-pansies.png", count: 10, alt:"yellow pansy"}
];

const mumData=[
    {type:"green mums", imageSrc:"/flowers/green-mums.png", count: 6, alt:"green mums"},
    {type:"pink mums", imageSrc:"/flowers/pink-mums.png", count: 16, alt:"pink mums"},
    {type:"purple mums", imageSrc:"/flowers/purple-mums.png", count: 13, alt:"purple mums"},
    {type:"red mums", imageSrc:"/flowers/red-mums.png", count: 13, alt:"red mums"},
    {type:"white mums", imageSrc:"/flowers/white-mums.png", count: 8, alt:"white mums"},
    {type:"yellow mums", imageSrc:"/flowers/yellow-mums.png", count: 13, alt:"yellow mums"}
];

const lilyData=[
    {type:"black lily", imageSrc:"/flowers/black-lilies.png", count: 3, alt:"black lily"},
    {type:"orange lily", imageSrc:"/flowers/orange-lilies.png", count: 0, alt:"orange lily"},
    {type:"pink lily", imageSrc:"/flowers/pink-lilies.png", count: 10, alt:"pink lily"},
    {type:"red lily", imageSrc:"/flowers/red-lilies.png", count: 10, alt:"red lily"},
    {type:"white lily", imageSrc:"/flowers/white-lilies.png", count: 5, alt:"white lily"},
    {type:"yellow lily", imageSrc:"/flowers/yellow-lilies.png", count: 4, alt:"yellow lily"}
];

const hyacinthData=[
    {type:"blue hyacinths", imageSrc:"/flowers/blue-hyacinths.png", count: 0, alt:"blue hyacinths"},
    {type:"orange hyacinths", imageSrc:"/flowers/orange-hyacinths.png", count: 0, alt:"orange hyacinths"},
    {type:"pink hyacinths", imageSrc:"/flowers/pink-hyacinths.png", count: 0, alt:"pink hyacinths"},
    {type:"purple hyacinths", imageSrc:"/flowers/purple-hyacinths.png", count: 0, alt:"purple hyacinths"},
    {type:"red hyacinths", imageSrc:"/flowers/red-hyacinths.png", count: 0, alt:"red hyacinths"},
    {type:"white hyacinths", imageSrc:"/flowers/white-hyacinths.png", count: 0, alt:"white hyacinths"},
    {type:"yellow hyacinths", imageSrc:"/flowers/yellow-hyacinths.png", count: 0, alt:"yellow hyacinths"}
];

const cosmosData =[
    {type:"black cosmos", imageSrc:"/flowers/black-cosmos.png", count: 0, alt:"black cosmos"},
    {type:"orange cosmos", imageSrc:"/flowers/orange-cosmos.png", count: 13, alt:"orange cosmos"},
    {type:"pink cosmos", imageSrc:"/flowers/pink-cosmos.png", count: 14, alt:"pink cosmos"},
    {type:"red cosmos", imageSrc:"/flowers/red-cosmos.png", count: 28, alt:"red cosmos"},
    {type:"white cosmos", imageSrc:"/flowers/white-cosmos.png", count: 14, alt:"white cosmos"},
    {type:"yellow cosmos", imageSrc:"/flowers/yellow-cosmos.png", count: 13, alt:"yellow cosmo"}
];

//want to store all the data about the different flower types in one array (roses, tulips, windflowers, cosmos, mums, etc...)
const allFlowers= [
    {
        flowerGroup: "Roses",
        data: rosesData //will get data from rosesData array
    },
    {
        flowerGroup: "Windflowers",
        data: windflowerData
    },
    {
        flowerGroup:"Tulips",
        data: tulipData
    },
    {
        flowerGroup: "Cosmos",
        data: cosmosData
    },
    {
        flowerGroup: "Hyacinths",
        data: hyacinthData
    },
    {
        flowerGroup: "Lilies",
        data: lilyData
    },
    {
        flowerGroup: "Mums",
        data: mumData
    },
    {
        flowerGroup: "Pansies",
        data: pansyData
    }
];

export default allFlowers;