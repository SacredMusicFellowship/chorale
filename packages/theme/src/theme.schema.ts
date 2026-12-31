import { z } from "zod";

export const appSchema = z.enum(["web", "native"]);
export const hexSchema = z.string().regex(/^#[0-9a-f]{6}$/);
const pixels = z.strictObject({ name: z.string(), px: z.number().nonnegative() });

export const themeSchema = z
  .strictObject({
    name: z.string(),
    fonts: z.array(z.strictObject({ app: appSchema, family: z.string(), usedFor: z.string() })).min(1),
    colors: z.array(z.strictObject({ name: z.string(), hex: hexSchema })).min(1),
    roles: z
      .array(
        z.strictObject({
          group: z.string(),
          name: z.string(),
          color: z.string(),
          usedFor: z.string(),
          apps: z.array(appSchema).nonempty(),
        }),
      )
      .min(1),
    fontSizes: z.array(pixels).min(1),
    fontWeights: z.array(z.strictObject({ name: z.string(), value: z.number() })).min(1),
    radii: z.array(pixels).min(1),
    spacing: z.array(pixels).min(1),
    shadows: z.array(z.strictObject({ name: z.string(), value: z.string() })).min(1),
  })
  .superRefine((theme, context) => {
    for (const key of ["colors", "roles", "fontSizes", "fontWeights", "radii", "spacing", "shadows"] as const) {
      const names = theme[key].map(({ name }) => name);
      const repeated = names.find((name, index) => names.indexOf(name) !== index);
      if (repeated) context.addIssue({ code: "custom", path: [key], message: `"${repeated}" is listed twice` });
    }
    const fonts = theme.fonts.map(({ app, family }) => `${app} ${family}`);
    const repeatedFont = fonts.find((font, index) => fonts.indexOf(font) !== index);
    if (repeatedFont) context.addIssue({ code: "custom", path: ["fonts"], message: `"${repeatedFont}" is listed twice` });
    const colors = new Set(theme.colors.map(({ name }) => name));
    for (const role of theme.roles) {
      if (!colors.has(role.color)) {
        context.addIssue({ code: "custom", path: ["roles"], message: `${role.name} uses unknown color "${role.color}"` });
      }
    }
  });
