import Cart from "../models/cartModels.js";

export const addToCart = async (req, res) => {
  try {
    const userID = req.user.userId;
    const { productID, quantity } = req.body;

    if (!productID) {
      return res.status(404).json({ msg: "No product found" });
    }
    const qty = parseInt(quantity) || 1;

    let cart = await Cart.findOne({ user: userID, status: "On-Going" });

    if (!cart) {
      cart = new Cart({
        user: userID,
        items: [{ product: productID, quantity: qty }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productID.toString()
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += qty;
        if (cart.items[itemIndex].quantity <= 0) {
          cart.items.splice(itemIndex, 1);
        }
      } else {
        cart.items.push({ product: productID, quantity: qty });
      }
    }
    await cart.save();
    res.status(200).json({ msg: "Item added to the Cart", cart });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error awit", error });
  }
};

export const removeItem = async (req, res) => {
  try {
    const userID = req.user.userId;
    const { productID } = req.body;

    let cart = await Cart.findOne({ user: userID, status: "On-Going" });

    if (!cart) {
      return res.status(404).json({ msg: "Error 404 not found" });
    }

    const updatedCart = cart.items.filter(
      (item) => item.product.toString() !== productID
    );

    if (updatedCart.length === cart.items.length) {
      return res.status(404).json({ msg: "Error 404 not found" });
    }

    cart.items = updatedCart;

    await cart.save();
    res.status(200).json({ msg: "Item removed from the Cart", cart });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error awit", error });
  }
};

export const getCart = async (req, res) => {
  try {
    const userID = req.user.userId;

    let cart = await Cart.findOne({ user: userID, status: "On-Going" }).populate("items.product");

    if (!cart) {
      return res.status(404).json({ msg: "Error 404 cart not found" });
    }

    const items = cart.items.map(item => ({
      productID: item.product._id,
      productName: item.product.productName,
      price: item.product.price,
      quantity: item.quantity,
      photoURL: item.product.photoURL,
    }))

    res.status(200).json({
      msg: "Here are the items in the cart",
      items
    });
  } catch (error) {
    res.status(500).json({ msg: "No cart found", error });
  }
};

export const checkOut = async (req, res) => {
  try {
    const userID = req.user.userId;

    let cart = await Cart.findOne({ user: userID, status: "On-Going" });

    if (!cart) {
      return res.status(404).json({ msg: "Error 404 not found" });
    }

    cart.status = "Checked-Out";
    await cart.save();

    res.status(200).json({ msg: "Cart Deleted", cart });
  } catch (error) {
    res.status(500).json({ msg: "No cart found", error });
  }
};

export const cancelTransaction = async (req, res) => {
  try {
    const userID = req.user.userId;

    let cart = await Cart.findOneAndDelete({
      user: userID,
      status: "On-Going",
    });

    if (!cart) {
      return res.status(404).json({ msg: "Error 404 not found" });
    }

    res.status(200).json({ msg: "Cart Deleted", cart });
  } catch (error) {
    res.status(500).json({ msg: "No cart found", error });
  }
};
