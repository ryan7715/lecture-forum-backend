import { z } from "zod";
import { RoleType } from "../../generated/prisma/enums.ts";
import { createUserSchema } from "./createUser.ts";

export const adminCreateUserSchema = createUserSchema.extend({
    role: z.enum(RoleType),
});

export type AdminCreateUserInputType = z.infer<typeof adminCreateUserSchema>;
