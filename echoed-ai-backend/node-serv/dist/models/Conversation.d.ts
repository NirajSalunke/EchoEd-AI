import { Schema } from "mongoose";
export declare const Conversation: import("mongoose").Model<{
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    status: "active" | "closed" | "handover";
    messages: import("mongoose").Types.DocumentArray<{
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }> & {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }>;
    startedAt: NativeDate;
    lastActive: NativeDate;
}, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    status: "active" | "closed" | "handover";
    messages: import("mongoose").Types.DocumentArray<{
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }> & {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }>;
    startedAt: NativeDate;
    lastActive: NativeDate;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    status: "active" | "closed" | "handover";
    messages: import("mongoose").Types.DocumentArray<{
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }> & {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }>;
    startedAt: NativeDate;
    lastActive: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    status: "active" | "closed" | "handover";
    messages: import("mongoose").Types.DocumentArray<{
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }> & {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }>;
    startedAt: NativeDate;
    lastActive: NativeDate;
}, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    status: "active" | "closed" | "handover";
    messages: import("mongoose").Types.DocumentArray<{
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }> & {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }>;
    startedAt: NativeDate;
    lastActive: NativeDate;
}>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<{
    orgId: import("mongoose").Types.ObjectId;
    sessionId: string;
    status: "active" | "closed" | "handover";
    messages: import("mongoose").Types.DocumentArray<{
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }> & {
        messageId: string;
        sender: "user" | "bot";
        channel: string;
        timestamp: NativeDate;
        text?: string | null;
        confidence?: number | null;
        language?: string | null;
    }>;
    startedAt: NativeDate;
    lastActive: NativeDate;
}> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=Conversation.d.ts.map