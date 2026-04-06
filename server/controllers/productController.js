import Product from "../models/Product.js";

export const addProduct = async (req, res) => {
  try {
    console.log("📥 Incoming POST /api/products:", req.body);

    const {
      productName,
      category,
      buyingPrice,
      sellingPrice,
      minSellingPrice,
      profitLoss,
      stock,
      description,
    } = req.body;

    // ✅ Verbose validation
    if (!productName) {
      return res.status(400).json({ message: "productName is required" });
    }
    if (!category) {
      return res.status(400).json({ message: "category is required" });
    }
    if (buyingPrice == null) {
      return res.status(400).json({ message: "buyingPrice is required" });
    }
    if (sellingPrice == null) {
      return res.status(400).json({ message: "sellingPrice is required" });
    }
    if (stock == null) {
      return res.status(400).json({ message: "stock is required" });
    }

    const buying = Number(buyingPrice);
    const selling = Number(sellingPrice);
    const minSelling = minSellingPrice != null ? Number(minSellingPrice) : buying;
    const profit = profitLoss != null ? Number(profitLoss) : selling - buying;
    const stockQty = Number(stock);

    // ✅ Additional validation
    if (isNaN(buying) || buying <= 0) {
      return res.status(400).json({ message: "buyingPrice must be a positive number" });
    }
    if (isNaN(selling) || selling <= 0) {
      return res.status(400).json({ message: "sellingPrice must be a positive number" });
    }
    if (isNaN(stockQty) || stockQty < 0) {
      return res.status(400).json({ message: "stock must be a non-negative number" });
    }

    const product = await Product.create({
      productName: productName.trim(),
      category: category.trim(),
      buyingPrice: buying,
      sellingPrice: selling,
      minSellingPrice: minSelling,
      profitLoss: profit,
      stock: stockQty,
      description: (description || "").trim(),
    });

    console.log("✅ Product created successfully:", product._id);
    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: product,
    });
  } catch (err) {
    console.error("❌ Error adding product:", err);
    res.status(500).json({
      message: err.message || "Failed to add product",
      error: process.env.NODE_ENV === "development" ? err.toString() : undefined
    });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch products" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch product" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const {
      productName,
      category,
      buyingPrice,
      sellingPrice,
      minSellingPrice,
      profitLoss,
      stock,
      description,
    } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        ...(productName != null && { productName }),
        ...(category != null && { category }),
        ...(buyingPrice != null && { buyingPrice: Number(buyingPrice) }),
        ...(sellingPrice != null && { sellingPrice: Number(sellingPrice) }),
        ...(minSellingPrice != null && { minSellingPrice: Number(minSellingPrice) }),
        ...(profitLoss != null && { profitLoss: Number(profitLoss) }),
        ...(stock != null && { stock: Number(stock) }),
        ...(description != null && { description }),
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to update product" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully", product });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to delete product" });
  }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const products = await Product.find(query).sort({ createdAt: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to fetch products" });
  }
};

export const searchProducts = async (req, res) => {
  try {
    const { query, category } = req.query;
    let searchQuery = {};

    if (query) {
      searchQuery.productName = { $regex: query, $options: "i" };
    }

    if (category) {
      searchQuery.category = category;
    }

    const products = await Product.find(searchQuery).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to search products" });
  }
};
