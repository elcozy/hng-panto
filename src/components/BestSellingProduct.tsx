import { useState } from "react";

type TPRoductCard = {
    item: {
        type: string;
        name: string;
        rating: number;
        cost: number;
        img: string;
    };
};
function ProductCard({ item }: TPRoductCard) {
    const { type, name, rating, cost, img } = item;
    return (
        <div className="product-card">
            <div className="type">{type}</div>
            <div className="name">{name}</div>
            <div className="rating">{rating}</div>
            <div className="cost">{cost}</div>
            <div className="img">{img}</div>
        </div>
    );
}
export default function BestSellingProduct() {
    const [count, setCount] = useState(0);

    const data = [
        {
            type: "Chair",
            name: "Nyantuy Chair",
            rating: 0,
            cost: 921,
            img: "",
        },
        {
            type: "Chair",
            name: "Anjay Chair",
            rating: 0,
            cost: 100,
            img: "",
        },
        {
            type: "Chair",
            name: "Baltsar Chair",
            rating: 0,
            cost: 100,
            img: "",
        },
        {
            type: "Chair",
            name: "Sakarias Armchair",
            rating: 0,
            cost: 100,
            img: "",
        },
    ];
    return (
        <div>
            {data.map((curr, i) => {
                return <ProductCard item={curr} />;
            })}
        </div>
    );
}
