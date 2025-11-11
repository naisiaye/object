

const desserts = [
{
    name : 'Cookie' ,
    price : 5
},
{
    name : 'cake' ,
     price : 15
},
{
    name : 'Icecream' ,
     price : 20
}
];


for (let i=0; i < desserts.length; i++){
    const individualDessert = (desserts[i]);
    console.log(individualDessert.name);
}