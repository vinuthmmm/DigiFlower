-- Supabase Database Schema for DigiBouquet
-- This schema matches the structures managed by our mock client.

-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'user', -- 'user' or 'admin'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- FLOWERS & GREENERY TABLE
CREATE TABLE IF NOT EXISTS public.flowers (
    id TEXT PRIMARY KEY, -- e.g., 'rose-red', 'tulip-yellow'
    name TEXT NOT NULL,
    meaning TEXT NOT NULL,
    symbolism TEXT,
    category TEXT NOT NULL CHECK (category IN ('flower', 'greenery')),
    color_hex TEXT NOT NULL,
    price NUMERIC DEFAULT 0.00 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- BOUQUETS TABLE
CREATE TABLE IF NOT EXISTS public.bouquets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    sender_name TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    message TEXT NOT NULL,
    card_style TEXT NOT NULL CHECK (card_style IN ('classic', 'vintage', 'romantic', 'modern', 'watercolor', 'midnight')),
    theme_id TEXT NOT NULL CHECK (theme_id IN ('blush', 'lavender', 'golden', 'cherry', 'midnight', 'ocean')),
    flowers JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of { flowerId: string, quantity: number }
    greenery JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of { greeneryId: string, quantity: number }
    is_public BOOLEAN DEFAULT FALSE NOT NULL,
    likes_count INTEGER DEFAULT 0 NOT NULL,
    views_count INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- LIKES TABLE (To track unique likes)
CREATE TABLE IF NOT EXISTS public.likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bouquet_id UUID NOT NULL REFERENCES public.bouquets(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL, -- session_id or user email/id
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    CONSTRAINT unique_bouquet_user_like UNIQUE (bouquet_id, user_id)
);

-- Create Indexes for fast querying
CREATE INDEX IF NOT EXISTS idx_bouquets_creator ON public.bouquets(creator_id);
CREATE INDEX IF NOT EXISTS idx_bouquets_is_public ON public.bouquets(is_public);
CREATE INDEX IF NOT EXISTS idx_bouquets_likes_count ON public.bouquets(likes_count DESC);
CREATE INDEX IF NOT EXISTS idx_likes_bouquet ON public.likes(bouquet_id);

-- Enable Row Level Security (RLS) for security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flowers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bouquets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;

-- Set up basic access policies (Public read on flowers and public bouquets, authenticated writes)
CREATE POLICY "Allow public read on flowers" ON public.flowers 
    FOR SELECT USING (true);

CREATE POLICY "Allow public read on public bouquets" ON public.bouquets 
    FOR SELECT USING (is_public = true OR creator_id = auth.uid());

CREATE POLICY "Allow authenticated/guest insert on bouquets" ON public.bouquets 
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow creator update on bouquets" ON public.bouquets 
    FOR UPDATE USING (creator_id = auth.uid());

CREATE POLICY "Allow creator delete on bouquets" ON public.bouquets 
    FOR DELETE USING (creator_id = auth.uid());

CREATE POLICY "Allow public read on likes" ON public.likes 
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert on likes" ON public.likes 
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public delete on likes" ON public.likes 
    FOR DELETE USING (true);
