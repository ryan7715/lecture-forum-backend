import { Router } from "express";
import replyController from "../controllers/replyController.ts";
import { authenticate } from "../middlewares/auth.ts";
import { replySchema } from "../schemas/reply/replySchema.ts";
import { validate } from "../middlewares/validate.ts";

const router = Router();

router.get("/:postId", authenticate, replyController.getReplyList);
router.post("/:postId", authenticate, validate(replySchema), replyController.createReply);
router.put("/:replyId", authenticate, validate(replySchema), replyController.updateReply);
router.delete("/:replyId", authenticate, replyController.deleteReply);

export default router;
