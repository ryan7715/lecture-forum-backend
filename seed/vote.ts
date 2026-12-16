// 모든 글에 대해서
// 임의의 사용자가 투표를 1번이나 2번에 랜덤으로 등록하게 하는 시딩 작업

import postService from "../src/services/postService.ts";
import userService from "../src/services/userService.ts";
import { VoteCreateInput } from "../src/generated/prisma/models/Vote.ts";
import voteService from "../src/services/voteService.ts";
import prisma from "../src/config/prisma.ts";

async function seedVotes() {
    try {
        const { list: posts } = await postService.getPostList(undefined, 1, 3000);
        if (posts.length === 0) {
            console.log("등록된 글이 존재하지 않습니다. 시딩을 종료합니다.");
            return;
        }

        const { list: users } = await userService.getUserList(1, 3000);
        if (users.length === 0) {
            console.log("등록된 사용자가 존재하지 않습니다. 시딩을 종료합니다.");
            return;
        }

        for (const post of posts) {
            try {
                const randomUser = users[Math.floor(Math.random() * users.length)];
                if (!randomUser) break;

                const dummyData: VoteCreateInput = {
                    option: Math.random() > 0.5 ? 2 : 1,
                    post: { connect: { id: post.id } },
                    user: { connect: { id: randomUser.id } },
                };

                await voteService.createVote(dummyData);
                console.log(`투표 생성 완료 : 사용자 ID (${randomUser.id}, 게시물 ID (${post.id}`);
            } catch (error) {
                console.log(`투표 생성 실패 : 게시물 ID (${post.id})`);
            }
        }
    } catch (error) {
        console.log("시딩 작업이 문제가 발생되어 종료되었습니다.");
    } finally {
        await prisma.$disconnect();
    }
}

seedVotes().then(() => {});
