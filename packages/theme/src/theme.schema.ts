import { z } from "zod";

export const appSchema = z.enum(["web", "native"]);
const hex = z.string().regex(/^#[0-9a-f]{6}$/);
const pixels = z.object({ name: z.string(), px: z.number().nonnegative() });

export const themeSchema = z
  .object({
    name: z.string(),
    fonts: z.array(z.object({ app: appSchema, family: z.string(), usedFor: z.string() })),
    colors: z.array(z.object({ name: z.string(), hex })),
    roles: z.array(
      z.object({
        group: z.string(),
        name: z.string(),
        color: z.string(),
        usedFor: z.string(),
        apps: z.array(appSchema).nonempty(),
      }),
    ),
    fontSizes: z.array(pixels),
    fontWeights: z.array(z.object({ name: z.string(), value: z.number() })),
    radii: z.array(pixels),
    spacing: z.array(pixels),
    shadows: z.array(z.object({ name: z.string(), value: z.string() })),
  })
  .superRefine((theme, context) => {
    for (const key of ["colors", "roles", "fontSizes", "fontWeights", "radii", "spacing", "shadows"] as const) {
      const names = theme[key].map(({ name }) => name);
      const repeated = names.find((name, index) => names.indexOf(name) !== index);
      if (repeated) context.addIssue({ code: "custom", path: [key], message: `"${repeated}" is listed twice` });
    }
    const colors = new Set(theme.colors.map(({ name }) => name));
    for (const role of theme.roles) {
      if (!colors.has(role.color)) {
        context.addIssue({ code: "custom", path: ["roles"], message: `${role.name} uses unknown color "${role.color}"` });
      }
    }
  });
