import { z } from 'zod';

export const BANNED_SLOP_REGEX =
  /\b(delve|culinary journey|symphony of flavors|symphony of flavours|tantalize|tantalise|taste buds|mouthwatering|elevate your|bursting with flavor|bursting with flavour|nestled|testament to|game-changer|look no further|tapestry of|embark on|crowd-pleaser|heavenly|to die for|secret weapon|explosion of flavor|explosion of flavour|20 minutes per 500g for pink|roasted to a blush|stay pink|pink inside|left pink|sear 2[–-]3 minutes|sear 90 seconds|flashed in the pan|170368|2508470)\b/i;

export function findBannedSlop(text: string): string[] {
  const hits: string[] = [];
  const re = new RegExp(BANNED_SLOP_REGEX.source, 'gi');
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) hits.push(m[0]);
  return [...new Set(hits)];
}

export function wordCount(text: string): number {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function formatIsoDuration(totalMinutes: number): string {
  const m = Math.max(0, Math.round(totalMinutes));
  const hrs = Math.floor(m / 60);
  const mins = m % 60;
  if (hrs > 0 && mins > 0) return `PT${hrs}H${mins}M`;
  if (hrs > 0) return `PT${hrs}H`;
  return `PT${mins}M`;
}

export const COURSE_SLUGS = [
  'classic-bangers-and-regional-sausages',
  'potato-mash-architectures',
  'onion-gravies-ale-jus-and-liquor',
  'toad-in-the-hole-bakes-and-pies',
  'pub-sides-peas-and-pickles',
  'puddings-and-pint-side-desserts',
] as const;

export const LEGACY_COLLECTION_SLUGS = [
  'breakfast',
  'roasts',
  'pies',
  'pub',
  'seafood',
  'soups',
  'sides',
  'baking',
  'desserts',
] as const;

export const REGION_SLUGS = [
  'cumbria-and-northern-fells',
  'lincolnshire-and-midlands',
  'east-anglia-and-newmarket',
  'west-country-and-gloucester',
  'scotland-and-borders',
  'london-pie-mash-and-pub-classics',
] as const;

export const IngredientItemSchema = z.object({
  metricQty: z.number().positive(),
  metricUnit: z.string().min(1),
  usQty: z.number().positive(),
  usUnit: z.string().min(1),
  item: z.string().min(2),
  prepNote: z.string().optional().default(''),
  pantryKey: z.string().optional().default(''),
  scalable: z.boolean().optional().default(true),
});

export const IngredientGroupSchema = z.object({
  group: z.string().optional().default(''),
  items: z.array(IngredientItemSchema).min(1),
});

export const StepSchema = z.object({
  stepNumber: z.number().int().positive(),
  phaseTitle: z.string().min(2),
  instruction: z.string().min(18),
  timerMinutes: z.number().positive().optional(),
  sensoryCue: z.string().min(10),
});

export const TemperatureSchema = z.object({
  label: z.string().min(2),
  celsius: z.number(),
  fanCelsius: z.number().optional(),
  fahrenheit: z.number(),
  gasMark: z.string().optional(),
  note: z.string().optional().default(''),
});

export const TroubleshootingRowSchema = z.object({
  symptom: z.string().min(6),
  rootCause: z.string().min(10),
  immediateFix: z.string().min(12),
});

export const VisualCheckpointSchema = z.object({
  stageNumber: z.number().int().min(1).max(3),
  stageLabel: z.string().min(4).max(52),
  tempC: z.number(),
  tempF: z.number(),
  textureCue: z.string().min(16).max(165),
  imageAvif: z.string().startsWith('/images/process/'),
  imageWebp: z.string().startsWith('/images/process/'),
  alt: z.string().min(16),
});

export const PlateSystemSchema = z.object({
  anchorRole: z.string().min(12),
  mashSlug: z.string().min(2),
  mashNote: z.string().min(12),
  gravySlug: z.string().min(2),
  gravyNote: z.string().min(12),
  sideCutSlug: z.string().min(2),
  sideCutNote: z.string().min(12),
  combinedPrepOrder: z.array(z.string().min(12)).min(3).max(6),
});

export const FsaSafetySchema = z.object({
  requiresPorkOrPoultryTemp: z.boolean(),
  requiresOffalTemp: z.boolean().optional().default(false),
  requiresRestWindow: z.boolean().optional().default(true),
  coreTempRule: z.string().min(14),
  storageAndReheatRule: z.string().min(18),
});

export const RecipeV2Schema = z
  .object({
    id: z.string().regex(/^\d{3}$/),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    status: z.enum(['published', 'draft']),
    titleEn: z.string().min(3),
    titleRegional: z.string().min(2),
    pronunciationEn: z.string().min(3),
    speechLang: z.literal('en-GB'),
    etymologyNote: z
      .string()
      .min(24)
      .refine((v) => wordCount(v) >= 10 && wordCount(v) <= 36, 'etymologyNote must be 10-36 words'),
    spoSummary: z.string().min(65).max(580),
    headnote: z
      .string()
      .refine((v) => wordCount(v) >= 85 && wordCount(v) <= 150, 'headnote must be ~90-140 words (85-150 bounds)'),
    course: z.enum(COURSE_SLUGS),
    legacyCollection: z.enum(LEGACY_COLLECTION_SLUGS),
    region: z.enum(REGION_SLUGS),
    countyOrigin: z.string().min(3),
    era: z.string().min(3),
    difficulty: z.enum(['Easy', 'Moderate', 'Involved']),
    dietaryTags: z.array(z.string()).default([]),
    allergens: z.array(z.string()).default([]),
    timings: z.object({
      prepMinutes: z.number().int().min(1),
      cookMinutes: z.number().int().min(0),
      passiveMinutes: z.number().int().min(1),
      restSummary: z.string().min(12),
      totalMinutes: z.number().int().positive(),
    }),
    temperatures: z.array(TemperatureSchema).min(1),
    yield: z.object({
      baseServings: z.number().positive(),
      unitLabel: z.string().min(2),
      portionSizeMetric: z.string().min(2),
      portionSizeUs: z.string().min(2),
      scaleMultipliers: z.tuple([z.literal(0.5), z.literal(1), z.literal(2), z.literal(3)]),
    }),
    ingredients: z.array(IngredientGroupSchema).min(1),
    steps: z.array(StepSchema).min(2),
    troubleshooting: z.array(TroubleshootingRowSchema).min(3).max(5),
    chefTips: z.array(z.string().min(20)).min(2).max(5),
    fsaSafety: FsaSafetySchema,
    plateSystem: PlateSystemSchema.optional(),
    butcherSpecKey: z.string().optional(),
    visualCheckpoints: z.array(VisualCheckpointSchema).length(3).optional(),
    pairedRecipeSlugs: z.array(z.string()).min(2).max(4),
    substitutionLimits: z.object({
      validExpatSubs: z.string().min(20),
      structuralBreakers: z.string().min(20),
    }),
    media: z.object({
      hero16x9: z.string().startsWith('/images/recipes/'),
      hero16x9Webp: z.string().startsWith('/images/recipes/'),
      card4x3: z.string().startsWith('/images/recipes/'),
      card4x3Webp: z.string().startsWith('/images/recipes/'),
      square1x1: z.string().startsWith('/images/recipes/'),
      ogCard: z.string().startsWith('/images/og/'),
      width: z.literal(1200),
      height: z.literal(675),
      alt: z.string().min(18),
      license: z.string().min(3),
      creator: z.string().min(2),
      sourceUrl: z.string().min(1),
      attributionRequired: z.boolean(),
      attributionText: z.string().optional().default(''),
    }),
    datePublished: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    dateModified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .superRefine((rec, ctx) => {
    const sum = rec.timings.prepMinutes + rec.timings.cookMinutes + rec.timings.passiveMinutes;
    if (sum !== rec.timings.totalMinutes) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['timings', 'totalMinutes'],
        message: `Timing parity violation: prep(${rec.timings.prepMinutes}) + cook(${rec.timings.cookMinutes}) + passive(${rec.timings.passiveMinutes}) = ${sum} !== total(${rec.timings.totalMinutes})`,
      });
    }
    if (rec.fsaSafety.requiresPorkOrPoultryTemp && !/75\s*°C|74\s*°C|70\s*°C/.test(rec.fsaSafety.coreTempRule)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['fsaSafety', 'coreTempRule'],
        message: 'Pork/poultry/game dish must explicitly state measured UK FSA core thermometer target (75 °C / 70 °C)',
      });
    }
    if (rec.fsaSafety.requiresOffalTemp && !/70\s*°C.*2\s*min/i.test(rec.fsaSafety.coreTempRule)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['fsaSafety', 'coreTempRule'],
        message: 'Liver/pate recipe must state 70 °C held for 2 minutes measured thermometer endpoint',
      });
    }
  });
