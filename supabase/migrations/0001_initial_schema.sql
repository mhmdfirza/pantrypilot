-- PantryPilot MVP Initial Schema Migration
-- Reference: PROJECT_SPEC.md Section 4 (Database Schema & Security)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Core Tables
CREATE TABLE public.pantries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    name TEXT NOT NULL
        CHECK (char_length(name) BETWEEN 1 AND 100),

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW(),

    CONSTRAINT unique_user_pantry
        UNIQUE (user_id, id)
);

CREATE TABLE public.ingredients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    pantry_id UUID NOT NULL
        REFERENCES public.pantries(id)
        ON DELETE CASCADE,

    name TEXT NOT NULL
        CHECK (char_length(name) BETWEEN 1 AND 100),

    category TEXT NOT NULL
        CHECK (
            category IN (
                'vegetables',
                'fruits',
                'meat',
                'seafood',
                'dairy',
                'eggs',
                'grains',
                'spices',
                'others'
            )
        ),

    quantity NUMERIC(10,2) NOT NULL
        CHECK (quantity > 0),

    unit TEXT NOT NULL
        CHECK (
            unit IN (
                'gram',
                'kg',
                'ml',
                'liter',
                'pcs',
                'pack',
                'bottle'
            )
        ),

    expiry_date DATE NULL,

    image_path TEXT NULL,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW()
);

CREATE TABLE public.recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    pantry_id UUID NOT NULL
        REFERENCES public.pantries(id)
        ON DELETE CASCADE,

    title TEXT NOT NULL
        CHECK (char_length(title) BETWEEN 1 AND 200),

    ingredients JSONB NOT NULL
        DEFAULT '[]'::jsonb,

    instructions JSONB NOT NULL
        DEFAULT '[]'::jsonb,

    prep_time_minutes INTEGER NULL
        CHECK (
            prep_time_minutes IS NULL
            OR prep_time_minutes BETWEEN 1 AND 600
        ),

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW()
);

-- 2. Indexes
CREATE INDEX idx_pantries_user_id
    ON public.pantries(user_id);

CREATE INDEX idx_ingredients_pantry_id
    ON public.ingredients(pantry_id);

CREATE INDEX idx_ingredients_expiry_date
    ON public.ingredients(expiry_date);

CREATE INDEX idx_ingredients_category
    ON public.ingredients(category);

CREATE INDEX idx_recipes_pantry_id
    ON public.recipes(pantry_id);

CREATE INDEX idx_recipes_created_at
    ON public.recipes(created_at DESC);

-- 3. Updated At Trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER ingredients_updated_at
BEFORE UPDATE ON public.ingredients
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

-- 4. Row Level Security (RLS)
ALTER TABLE public.pantries
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.ingredients
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.recipes
ENABLE ROW LEVEL SECURITY;

-- Pantry Policies
CREATE POLICY "Users can select own pantries"
ON public.pantries
FOR SELECT
TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "Users can insert own pantries"
ON public.pantries
FOR INSERT
TO authenticated
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own pantries"
ON public.pantries
FOR UPDATE
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own pantries"
ON public.pantries
FOR DELETE
TO authenticated
USING (user_id = auth.uid());

-- Ingredient Policies
CREATE POLICY "Users can select own ingredients"
ON public.ingredients
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = ingredients.pantry_id
          AND p.user_id = auth.uid()
    )
);

CREATE POLICY "Users can insert own ingredients"
ON public.ingredients
FOR INSERT
TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = ingredients.pantry_id
          AND p.user_id = auth.uid()
    )
);

CREATE POLICY "Users can update own ingredients"
ON public.ingredients
FOR UPDATE
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = ingredients.pantry_id
          AND p.user_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = ingredients.pantry_id
          AND p.user_id = auth.uid()
    )
);

CREATE POLICY "Users can delete own ingredients"
ON public.ingredients
FOR DELETE
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = ingredients.pantry_id
          AND p.user_id = auth.uid()
    )
);

-- Recipe Policies
CREATE POLICY "Users can select own recipes"
ON public.recipes
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = recipes.pantry_id
          AND p.user_id = auth.uid()
    )
);

CREATE POLICY "Users can insert own recipes"
ON public.recipes
FOR INSERT
TO authenticated
WITH CHECK (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = recipes.pantry_id
          AND p.user_id = auth.uid()
    )
);

CREATE POLICY "Users can delete own recipes"
ON public.recipes
FOR DELETE
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.pantries p
        WHERE p.id = recipes.pantry_id
          AND p.user_id = auth.uid()
    )
);

-- 5. Storage Bucket & Policies (Private Ingredient Images)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'ingredient-images',
    'ingredient-images',
    false,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Users can select own ingredient images"
ON storage.objects
FOR SELECT
TO authenticated
USING (
    bucket_id = 'ingredient-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can insert own ingredient images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'ingredient-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can update own ingredient images"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'ingredient-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
)
WITH CHECK (
    bucket_id = 'ingredient-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users can delete own ingredient images"
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'ingredient-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
);
