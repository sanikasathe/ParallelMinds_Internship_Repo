
import prisma from "../config/prisma.js";
//read
export async function getAllCategories() {
  const result = await prisma.categories.findMany(
    {
      
      select:{
       category_id:true,
       category_name: true
      }
    }
  );
  return result;
}

//create
export async function createCategory(category_name: string) {
  const result = await prisma.categories.create(
    {
      data:{
        category_name:category_name
      }
    }
  );

  return result;
}

//update
const updateCategory = async (
  category_id: number,
  category_name: string
) => {
  const existingCategory = await prisma.categories.findUnique({
    where: {
      category_id: category_id
    }
  });

  if (!existingCategory) {
    return null;
  }

  const result = await prisma.categories.update({
    where: {
      category_id: category_id
    },
    data: {
      category_name: category_name
    }
  });

  return result;
};

//delete
const deleteCategory = async (category_id: number) => {
  const existingCategory = await prisma.categories.findUnique({
    where: {
      category_id: category_id
    }
  });

  if (!existingCategory) {
    return null;
  }

  const result = await prisma.categories.delete({
    where: {
      category_id: category_id
    }
  });

  return result;
};
export {updateCategory,deleteCategory};