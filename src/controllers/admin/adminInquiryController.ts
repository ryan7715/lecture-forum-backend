import { Request, Response } from "express";
import inquiryService from "../../services/inquiryService.ts";
import { InquiryAnswerInputType } from "../../schemas/inquiry/inquiryAnswer.ts";
import {
    InquiryUpdateInput,
    InquiryWhereUniqueInput,
} from "../../generated/prisma/models/Inquiry.ts";
import { PrismaClientKnownRequestError } from "../../generated/prisma/internal/prismaNamespace.ts";

const getInquiryList = async (req: Request, res: Response) => {
    try {
        // 필요한 정보를 꺼내고
        const page = Number(req.query.page) || 1;
        const size = Number(req.query.size) || 20;

        // 서비스로 보내고
        const result = await inquiryService.getInquiryList(page, size);

        // res에 담고
        res.status(200).json({
            message: "1:1 문의 목록 조회가 완료되었습니다.",
            data: result,
        });
    } catch (error) {
        res.status(500).json({
            message: "1:1 문의 목록 조회 시 서버 에러가 발생 되었습니다.",
        });
    }
};

const getInquiry = async (req: Request<{ inquiryId: string }>, res: Response) => {
    try {
        const inquiryId = Number(req.params.inquiryId);
        if (isNaN(Number(inquiryId))) {
            return res.status(404).json({
                message: "1:1 문의 게시글이 존재하지 않습니다.",
            });
        }

        const result = await inquiryService.getInquiry(inquiryId);
        res.status(200).json({
            message: "1:1 문의 게시글 조회가 완료 되었습니다.",
            data: result,
        });
    } catch (error) {
        res.status(500).json({
            message: "1:1 문의 게시글 조회 시 서버 에러가 발생되었습니다.",
        });
    }
};

const inquiryAnswer = async (req: Request<{ inquiryId: string }>, res: Response) => {
    try {
        const { answer }: InquiryAnswerInputType = req.body;
        const inquiryId = Number(req.params.inquiryId);
        if (isNaN(Number(inquiryId))) {
            return res.status(404).json({
                message: "1:1 문의 게시글이 존재하지 않습니다.",
            });
        }

        const input: InquiryUpdateInput = {
            answer,
            answeredAt: new Date(),
        };

        const where: InquiryWhereUniqueInput = {
            id: inquiryId,
        };

        const result = await inquiryService.updateInquiry(input, where);
        res.status(200).json({
            message: "1:1 문의 답변 등록이 완료되었습니다.",
            data: result,
        });
    } catch (error) {
        if (error instanceof PrismaClientKnownRequestError) {
            if (error.code === "P2025") {
                return res.status(404).json({
                    message: "답변을 등록할 1:1문의 게시글이 존재하지 않습니다.",
                });
            }
        }
        res.status(500).json({
            message: "1:1 문의에 답변을 등록할 때 서버 에러가 발생되었습니다.",
        });
    }
};

const deleteInquiryAnswer = async (req: Request, res: Response) => {
    try {
        const inquiryId = Number(req.params.inquiryId);
        if (isNaN(Number(inquiryId))) {
            return res.status(404).json({
                message: "1:1 문의 게시글이 존재하지 않습니다.",
            });
        }

        const input: InquiryUpdateInput = {
            answer: null,
            answeredAt: null,
        };

        const where: InquiryWhereUniqueInput = {
            id: inquiryId,
        };

        const result = await inquiryService.updateInquiry(input, where);
        res.status(200).json({
            message: "1:1 문의 답변 삭제가 완료되었습니다.",
            data: result,
        });
    } catch (error) {
        if (error instanceof PrismaClientKnownRequestError) {
            if (error.code === "P2025") {
                return res.status(404).json({
                    message: "답변을 등록할 1:1문의 게시글이 존재하지 않습니다.",
                });
            }
        }
        res.status(500).json({
            message: "1:1 문의에 답변을 등록할 때 서버 에러가 발생되었습니다.",
        });
    }
};

export default {
    getInquiryList,
    getInquiry,
    inquiryAnswer,
    deleteInquiryAnswer,
};