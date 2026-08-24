const express = require("express");

const {
  createNotification,
  getUserNotifications,
  getNotification,
  markAsRead,
  deleteNotification,
} = require("../controllers/notification.controller");

const router = express.Router();

router.post("/", createNotification);

router.get("/user/:userId", getUserNotifications);

router.get("/:id", getNotification);

router.patch("/:id/read", markAsRead);

router.delete("/:id", deleteNotification);

module.exports = router;