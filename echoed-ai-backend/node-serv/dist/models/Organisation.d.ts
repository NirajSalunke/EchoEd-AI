import { Schema } from "mongoose";
export declare const Organization: import("mongoose").Model<{
    name: string;
    apiKeys: import("mongoose").Types.DocumentArray<{
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }> & {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }>;
}, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    name: string;
    apiKeys: import("mongoose").Types.DocumentArray<{
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }> & {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }>;
}, {}, import("mongoose").DefaultSchemaOptions> & {
    name: string;
    apiKeys: import("mongoose").Types.DocumentArray<{
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }> & {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }>;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
    name: string;
    apiKeys: import("mongoose").Types.DocumentArray<{
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }> & {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }>;
}, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    name: string;
    apiKeys: import("mongoose").Types.DocumentArray<{
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }> & {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }>;
}>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<{
    name: string;
    apiKeys: import("mongoose").Types.DocumentArray<{
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }> & {
        key: string;
        active: boolean;
        createdAt: NativeDate;
    }>;
}> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=Organisation.d.ts.map