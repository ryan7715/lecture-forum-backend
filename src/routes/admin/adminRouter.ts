import { Router } from "express";


// 관리자의 라우터
// 이 라우터에는 일반 사용자는 도착되지 말아야 함 <- 사용자 권한
const router = Router();

export default router;