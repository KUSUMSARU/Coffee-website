import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store for backend demo
  const orders: any[] = [];
  const contacts: any[] = [];
  const subscribers: string[] = [];

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString(), location: "Kalikanagar, Butwal, Nepal" });
  });

  app.get("/api/location", (_req, res) => {
    res.json({
      branch: "Brew Haven Butwal",
      address: "Kalikanagar-11, Kalika Chowk, Siddhartha Highway, Butwal, Rupandehi, Nepal",
      phone: "+977 71-550123 / +977 9857012345",
      email: "butwal@brewhaven.com.np",
      coordinates: { lat: 27.6872, lng: 83.4658 },
      mapEmbedUrl: "https://maps.google.com/maps?q=Kalikanagar%20Butwal%20Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed",
      openingHours: {
        weekdays: "6:30 AM – 9:30 PM",
        weekends: "7:00 AM – 10:00 PM"
      }
    });
  });

  app.post("/api/orders", (req, res) => {
    const { items, customerName, phone, tableOrAddress, orderType, paymentMethod, grandTotal } = req.body;
    if (!customerName || !phone) {
      return res.status(400).json({ error: "Customer name and phone number are required" });
    }

    const orderId = `BH-BTL-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      orderId,
      items: items || [],
      customerName,
      phone,
      tableOrAddress: tableOrAddress || "N/A",
      orderType: orderType || "pickup",
      paymentMethod: paymentMethod || "fonepay",
      grandTotal: grandTotal || 0,
      status: "Brewing in Progress",
      estimatedMins: 12,
      createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    console.log(`[Backend] New order placed: ${orderId} by ${customerName}`);
    res.status(201).json({ success: true, order: newOrder });
  });

  app.get("/api/orders/:orderId", (req, res) => {
    const order = orders.find(o => o.orderId === req.params.orderId);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: "Name and message are required" });
    }
    const newMsg = { id: Date.now(), name, email, phone, subject, message, createdAt: new Date().toISOString() };
    contacts.push(newMsg);
    console.log(`[Backend] New contact message from ${name}`);
    res.status(201).json({ success: true, message: "Thank you for contacting Brew Haven Kalikanagar! We will get back to you shortly." });
  });

  app.post("/api/newsletter", (req, res) => {
    const { email } = req.body;
    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Please enter a valid email address" });
    }
    if (!subscribers.includes(email)) {
      subscribers.push(email);
    }
    res.json({ success: true, message: "Subscribed successfully to Brew Haven Butwal special offers!" });
  });

  // Vite middleware for dev or Static serve for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
