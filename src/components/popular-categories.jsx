import axios from "axios";
import { useState, useEffect } from "react";
import { PopularCard } from "./popular-card";

export const PopularCategories = () => {
    const [datas, setDatas] = useState([]);

    useEffect(() => {
        axios
            .get('https://dummyjson.com/recipes?limit=12')
            .then((res) => {
                setDatas(res.data.recipes);
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="flex flex-wrap justify-center gap-6 py-10">
            {datas.map((item) => (
                <PopularCard key={item.id} img={item.image} title={item.name} />
            ))}
        </div>
    );
};
