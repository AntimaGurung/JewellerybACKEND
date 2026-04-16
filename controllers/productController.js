const Product = require("../models/Product");
const { cloudinary } = require("../cloudinary/cloudinary");
const fs = require("fs");

// GET all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    console.error("GET PRODUCTS ERROR:", err);
    res.status(500).json({ message: "Failed to get products", error: err.message });
  }
};

// CREATE a new product
exports.createProduct = async (req, res) => {
  try {
    const { title, stock, price, description, rating } = req.body;

    if (!title || !description || stock == null || price == null || rating == null) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const parsedStock = Number(stock);
    const parsedPrice = Number(price);
    const parsedRating = Number(rating);

    if (isNaN(parsedStock) || isNaN(parsedPrice) || isNaN(parsedRating)) {
      return res.status(400).json({ message: "Stock, price, and rating must be numbers" });
    }

    let imageUrl = null;
    let imagePublicId = null;

    if (req.file) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: "products",
        });
        imageUrl = result.secure_url;
        imagePublicId = result.public_id;
      } catch (err) {
        console.error("IMAGE UPLOAD ERROR:", err);
        return res.status(500).json({ message: "Image upload failed", error: err.message });
      } finally {
        if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      }
    }

    const product = new Product({
      title,
      stock: parsedStock,
      price: parsedPrice,
      description,
      rating: parsedRating,
      image: imageUrl,
      imagePublicId,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error("CREATE PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to add product", error: err.message });
  }
};

// UPDATE a product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (req.file) {
      try {
        if (product.imagePublicId) await cloudinary.uploader.destroy(product.imagePublicId);

        const result = await cloudinary.uploader.upload(req.file.path, { folder: "products" });
        product.image = result.secure_url;
        product.imagePublicId = result.public_id;
      } catch (err) {
        console.error("IMAGE UPDATE ERROR:", err);
        return res.status(500).json({ message: "Image update failed", error: err.message });
      } finally {
        if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      }
    }

    const { title, stock, price, description, rating } = req.body;
    if (title) product.title = title;
    if (description) product.description = description;
    if (stock != null) product.stock = Number(stock);
    if (price != null) product.price = Number(price);
    if (rating != null) product.rating = Number(rating);

    await product.save();
    res.status(200).json(product);
  } catch (err) {
    console.error("UPDATE PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to update product", error: err.message });
  }
};

// DELETE a product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.imagePublicId) await cloudinary.uploader.destroy(product.imagePublicId);

    await product.deleteOne();
    res.sendStatus(204);
  } catch (err) {
    console.error("DELETE PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to delete product", error: err.message });
  }
};