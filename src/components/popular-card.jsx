import React from "react";

export const PopularCard = ({ img, title }) => {
    return (
        <div className="w-[200px] h-[213px] flex flex-col items-center border border-[#e6e6e6] rounded-[5px]">
            <img src={img} alt={title} className="w-[150px] h-[150px] pt-4" />
            <p className="font-medium pt-4 ">{title}</p>
        </div>
    );
};
