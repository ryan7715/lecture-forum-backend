import prisma from "../config/prisma.ts";
import { CategoryCreateInput, CategoryUpdateInput } from "../generated/prisma/models/Category.ts";

const createCategory = async (data: CategoryCreateInput) => {
    return await prisma.category.create({
        data,
    });
};


const updateCategory = async (id: number, data: CategoryUpdateInput) => {
    // UPDATE category SET name = '뭐뭐' WHERE id = z;
    // data 라는 매개변수에 { name: 'xx' }
    // data라는 매개변수에 { name: 'xx' }
    // update 메소드로 create와 마찬가지로, 업데이트가 "끝난" category 데이터를 반환

    return await prisma.category.update({
        data,
        where: {
            id,
        },
    });
};



export default {
    createCategory,
    updateCategory,
};

