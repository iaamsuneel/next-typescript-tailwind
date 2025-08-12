import { imageItem } from "@/utils/types";
import Image from "next/image";
import React from "react";
interface SliderItemProps {
  item: imageItem;
}
const SliderItem: React.FC<SliderItemProps> = ({ item }) => {
  return (
    <div>
      <Image
        src={item.image_url}
        alt={item.title}
        width={600}
        height={400}
        className="rounded-m"
      />
    </div>
  );
};
export default SliderItem;
