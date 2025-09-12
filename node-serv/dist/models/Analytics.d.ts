import { Schema } from "mongoose";
export declare const Analytics: import("mongoose").Model<{
    createdAt: NativeDate;
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    userMessages: number;
    botMessages: number;
    fallbacks: number;
}, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    createdAt: NativeDate;
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    userMessages: number;
    botMessages: number;
    fallbacks: number;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    createdAt: NativeDate;
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    userMessages: number;
    botMessages: number;
    fallbacks: number;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
    createdAt: NativeDate;
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    userMessages: number;
    botMessages: number;
    fallbacks: number;
}, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    userMessages: number;
    botMessages: number;
    fallbacks: number;
}>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<{
    createdAt: NativeDate;
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    userMessages: number;
    botMessages: number;
    fallbacks: number;
}> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=Analytics.d.ts.map