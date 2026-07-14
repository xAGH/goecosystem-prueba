import { Static, Type } from "@sinclair/typebox";

export const EpsSchema = Type.Object({
  codigo: Type.String(),
  nombre: Type.String(),
});

export const EpsListResponseSchema = Type.Array(EpsSchema);

export type Eps = Static<typeof EpsSchema>;
