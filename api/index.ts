import { Server } from "socket.io";
import "dotenv/config";

const origins = (process.env.ORIGIN ?? "")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

const io = new Server({
  cors: {
    origin: origins
  }
});

const port = Number(process.env.PORT);

io.listen(port);
console.log(`Chat server is running on port ${port}`);

io.on("connection", (socket) => {
  console.log("User connected to chat:", socket.id);

  socket.on("joinRoom", (roomId: string) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);
  });

  socket.on("sendMessage", (data: { roomId: string; message: string; user: string }) => {
    io.to(data.roomId).emit("receiveMessage", {
      message: data.message,
      user: data.user,
      timestamp: new Date().toISOString()
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected from chat:", socket.id);
  });
});
