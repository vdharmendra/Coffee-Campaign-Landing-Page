import Espresso from './img/espresso.jpg';
import Latte from './img/latte.jpg';
import ColdBrew from './img/cold-brew.jpg';

const products = [
    {
        id: 1,
        title: "Espresso Coffee",
        img: Espresso,
        price: 5.99,
        description: "A strong and bold espresso"
    },
    {
        id: 2,
        title: "Latte",
        img: Latte,
        price: 6.99,
        description: "A creamy cappuccion with a perfect blend of espresso and milk foam",
    }, {
        id: 3,
        title: "Cold Brew",
        img: ColdBrew,
        price: 7.49,
        description: "A smooth and creamy latte made with steamed milk and espresso.",
    },
];

export default products;