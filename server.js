import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*"
  }
});

// صفحة اختبار
app.get("/", (req, res) => {
  res.send("✅ Supervisor WebSocket Server is running");
});

// WebSocket
io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  socket.on("critical_event", (data) => {
    console.log("🚨 Critical event received:", data);

    // إعادة بث الحدث لكل المشرفين
    io.emit("critical_event", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected:", socket.id);
  });
});

// Render يحدد PORT تلقائيًا
const PORT = process.env.PORT || 10000;
httpServer.listen(PORT, () => {
  console.log("🚀 Server running on port", PORT);
});
