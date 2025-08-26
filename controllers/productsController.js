import Product from "../models/productModels.js";

export const registerProduct = async (req, res) => {
  const {
    productName,
    photoURL,
    price,
    productDescription,
    category,
  } = req.body;

  const addedBy = req.user.name

  try {
    const productExists = await Product.findOne({ productName });

    if (productExists) {
      return res.status(400).json({ msg: "Product already registered" });
    }

    const newProduct = await Product.create({
      productName,
      photoURL,
      price,
      productDescription,
      category,
      addedBy,
    });

    res.status(201).json({
      msg: "Product registered",
      Product: { id: newProduct._id, name: newProduct.productName },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

//Get Products
export const getProduct = async (req, res) => {
  const { category, minPrice, maxPrice, search } = req.query;

  const filter = {};

  if (category && category !== "all") {
    filter.category = category.toLowerCase();
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  if (search) {
    filter.productName = {$regex: search, $options: "i"}
  }

  try {
    const showProducts = await Product.find(filter,
      {
        productName: 1,
        photoURL: 1,
        price: 1,
        productDescription: 1,
        _id: 1,
        category: 1,
        addedBy: 1,
        updatedAt:1,
      }
    );
    if(category === "all")
   { res.status(201).json({
      msg: "These are all the Products that are registered",
      Product: showProducts,
    })}else{
      res.status(201).json({
      msg: "These are all the filtered products",
      Product: showProducts,
    })

    };
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

//Get Products by Id
export const getProductByID = async (req, res) => {
  const { id } = req.params;
  try {
    const showProductsByID = await Product.findById(id, {
      productName: 1,
      photoURL: 1,
      price: 1,
      productDescription: 1,
      _id: 1,
      category: 1,
      addedBy: 1,
    });

    if (showProductsByID === null) {
      return res.status(404).json({ msg: "Product not Found" });
    }

    res.status(201).json({
      msg: "This is the selected product using ID",
      Product: showProductsByID,
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

//Edit Product (Admin Privilage)

export const editProduct = async (req, res) => {
  const { id } = req.params;
  const updatedProduct = req.body;

  try {
    const editedProduct = await Product.findByIdAndUpdate(id, updatedProduct, {
      new: true,
      runValidators: true,
    });
    if (editedProduct === null) {
      return res.status(404).json({ msg: "Product not Found" });
    }
    res.status(201).json({
      msg: "Product updated",
      product: { data: editedProduct },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

//Delete Product (Admin Privelage)

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (deletedProduct === null) {
      return res.status(404).json({ msg: "Product not Found" });
    }
    res.status(201).json({
      msg: "Product deleted",
      product: { data: deletedProduct },
    });
  } catch (error) {
    res.status(500).json({ msg: "Server error", error });
  }
};

