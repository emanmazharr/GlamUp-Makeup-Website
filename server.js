const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const path = require("path");

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// MongoDB connection
const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

let db;

async function ensureDBConnection() {
  try {
    if (!db) {
      await client.connect();
      db = client.db("GlamUpDB");
      console.log("✅ Connected to MongoDB");
    }
    await db.admin().ping();
    return true;
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    db = null;
    return false;
  }
}

async function connectDB() {
  try {
    await ensureDBConnection();
    const collections = ["reviews", "orders", "blog", "cart", "contacts"];
    for (const col of collections) {
        try { await db.createCollection(col); } catch (e) {}
    }
    console.log("✅ Database and Collections Ready");
  } catch (err) {
    console.error("❌ Startup Error:", err);
  }
}

connectDB();

// FIX: Removed the '*' and 'any'. Simple string prefixing works best.
app.use("/api", (req, res, next) => {
  if (!db) {
    return res.status(503).json({ error: "Database not connected." });
  }
  next();
});

// --- API Routes ---

app.get("/api/reviews", async (req, res) => {
  try {
    const reviews = await db.collection("reviews").find({}).sort({ date: -1 }).toArray();
    res.json(reviews);
  } catch (err) { res.status(500).send(err); }
});

app.post("/api/reviews", async (req, res) => {
  try {
    await db.collection("reviews").insertOne({ ...req.body, date: new Date() });
    res.json({ success: true });
  } catch (err) { res.status(500).send(err); }
});

app.get("/api/blog", async (req, res) => {
  try {
    const posts = await db.collection("blog").find({}).sort({ date: -1 }).toArray();
    // Ensure _id is serialized as string for frontend
    const serializedPosts = posts.map(post => ({
      ...post,
      _id: post._id ? post._id.toString() : post._id
    }));
    res.json(serializedPosts);
  } catch (err) { res.status(500).send(err); }
});

app.get("/api/blog/:id", async (req, res) => {
  try {
    const postId = req.params.id;
    let post = null;
    
    // Try to find by ObjectId first
    if (ObjectId.isValid(postId)) {
      try {
        post = await db.collection("blog").findOne({ _id: new ObjectId(postId) });
      } catch (idError) {
        // ObjectId conversion failed, continue to other methods
      }
    }
    
    // If not found, try finding by string id field
    if (!post) {
      post = await db.collection("blog").findOne({ id: postId });
    }
    
    // If still not found, try to find all posts and match manually (fallback)
    if (!post) {
      const allPosts = await db.collection("blog").find({}).toArray();
      post = allPosts.find(p => {
        if (p._id) {
          const idStr = p._id.toString ? p._id.toString() : String(p._id);
          return idStr === postId;
        }
        return p.id === postId;
      });
    }
    
    if (!post) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    
    // Serialize _id for frontend
    const serializedPost = {
      ...post,
      _id: post._id ? post._id.toString() : post._id
    };
    
    res.json(serializedPost);
  } catch (err) { 
    console.error("Error fetching blog post:", err);
    res.status(500).json({ error: err.message }); 
  }
});

app.post("/api/orders", async (req, res) => {
  try {
    const order = { ...req.body, orderId: `ORD-${Date.now()}`, date: new Date() };
    await db.collection("orders").insertOne(order);
    res.json({ success: true, orderId: order.orderId });
  } catch (err) { res.status(500).send(err); }
});

// Blog post creation endpoint (for admin/testing)
app.post("/api/blog", async (req, res) => {
  try {
    const post = { ...req.body, date: new Date() };
    const result = await db.collection("blog").insertOne(post);
    res.json({ success: true, id: result.insertedId });
  } catch (err) { 
    console.error("Error creating blog post:", err);
    res.status(500).json({ error: err.message }); 
  }
});

// Cart API endpoints
app.get("/api/cart/:userId", async (req, res) => {
  try {
    const userId = req.params.userId || "default";
    const cart = await db.collection("cart").findOne({ userId });
    res.json(cart ? cart.items : []);
  } catch (err) { 
    console.error("Error fetching cart:", err);
    res.status(500).json({ error: err.message }); 
  }
});

app.post("/api/cart/:userId", async (req, res) => {
  try {
    const userId = req.params.userId || "default";
    const { items } = req.body;
    await db.collection("cart").updateOne(
      { userId },
      { $set: { userId, items, updatedAt: new Date() } },
      { upsert: true }
    );
    res.json({ success: true });
  } catch (err) { 
    console.error("Error saving cart:", err);
    res.status(500).json({ error: err.message }); 
  }
});

app.delete("/api/cart/:userId", async (req, res) => {
  try {
    const userId = req.params.userId || "default";
    await db.collection("cart").deleteOne({ userId });
    res.json({ success: true });
  } catch (err) { 
    console.error("Error clearing cart:", err);
    res.status(500).json({ error: err.message }); 
  }
});

// Route for contact form
app.post("/contact", async (req, res) => {
  try {
    await db.collection("contacts").insertOne({ ...req.body, date: new Date() });
    res.json({ success: true });
  } catch (err) { res.status(500).send(err); }
});

// Catch-all for API (Must be last API route)
app.use("/api", (req, res) => {
  res.status(404).json({ error: "API endpoint not found" });
});

app.listen(port, () => {
  console.log(`🚀 Server: http://localhost:${port}`);
});