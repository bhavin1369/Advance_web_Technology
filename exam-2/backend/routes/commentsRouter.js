import express from "express";
import Comment from "../models/Comment.js";
import Task from "../models/Task.js";
import authenticateToken from "../middleware/authenticateToken.js";

const commentsRouter = express.Router();
const verifyTaskExists = async (req, res, next) => {
  try {
    const { taskId } = req.params || req.body;
    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error verifying task.",
      error: error.message,
    });
  }
};
commentsRouter.get(
  "/task/:taskId",
  authenticateToken,
  verifyTaskExists,
  async (req, res) => {
    try {
      const { taskId } = req.params;

      const comments = await Comment.find({ taskId })
        .populate("userId", "username email")
        .sort({ createdAt: -1 })
        .exec();

      res.status(200).json({
        success: true,
        data: comments,
        count: comments.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error retrieving comments.",
        error: error.message,
      });
    }
  },
);

commentsRouter.post("/", authenticateToken, async (req, res) => {
  try {
    const { text, taskId } = req.body;
    const userId = req.user.id; 

    if (!text || !taskId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: text and taskId.",
      });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    const newComment = new Comment({
      text,
      taskId,
      userId,
    });

    const savedComment = await newComment.save();

    const populatedComment = await Comment.findById(savedComment._id).populate(
      "userId",
      "username email",
    );

    res.status(201).json({
      success: true,
      message: "Comment created successfully.",
      data: populatedComment,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error.",
        error: Object.values(error.errors).map((e) => e.message),
      });
    }

    res.status(500).json({
      success: false,
      message: "Error creating comment.",
      error: error.message,
    });
  }
});

commentsRouter.put("/:commentId", authenticateToken, async (req, res) => {
  try {
    const { commentId } = req.params;
    const { text } = req.body;
    const userId = req.user.id;


    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Comment text is required.",
      });
    }


    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found.",
      });
    }

    if (comment.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to update this comment.",
      });
    }

    comment.text = text;
    const updatedComment = await comment.save();

    const populatedComment = await Comment.findById(
      updatedComment._id,
    ).populate("userId", "username email");

    res.status(200).json({
      success: true,
      message: "Comment updated successfully.",
      data: populatedComment,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error.",
        error: Object.values(error.errors).map((e) => e.message),
      });
    }

    res.status(500).json({
      success: false,
      message: "Error updating comment.",
      error: error.message,
    });
  }
});


commentsRouter.delete("/:commentId", authenticateToken, async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id; 

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found.",
      });
    }

    if (comment.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to delete this comment.",
      });
    }

    await Comment.findByIdAndDelete(commentId);

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting comment.",
      error: error.message,
    });
  }
});

commentsRouter.get("/:commentId", authenticateToken, async (req, res) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId)
      .populate("userId", "username email")
      .populate("taskId", "title");

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving comment.",
      error: error.message,
    });
  }
});

export default commentsRouter;
