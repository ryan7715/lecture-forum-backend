import prisma from "../config/prisma.ts";
import { ReplyCreateInput } from "../generated/prisma/models/Reply.ts";

const createReply = async (input: ReplyCreateInput) => {
    return await prisma.reply.create({
        data: input,
    });
};

export default {
    createReply,
};
