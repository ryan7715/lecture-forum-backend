import { Router } from "express";
import replyController from "../controllers/replyController.ts";
import { authenticate } from "../middlewares/auth.ts";
import { createReplySchema } from "../schemas/reply/createReply.ts";
import { validate } from "../middlewares/validate.ts";

const router = Router();

router.post("/:postId", authenticate, validate(createReplySchema), replyController.createReply);

export default router;
