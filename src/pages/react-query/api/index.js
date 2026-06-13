const productList = [
  {
    title: "product 1",
    id: 1,
  },
  {
    title: "product 2",
    id: 2,
  },
  {
    title: "product 3",
    id: 3,
  },
  {
    title: "product 4",
    id: 4,
  },
  {
    title: "product 5",
    id: 4,
  },
];
export const fetchListOfproducts = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return productList;
};
export const addnewproduct = async(productName) => {
    await new Promise((resolve)=> setTimeout(RE))
}
