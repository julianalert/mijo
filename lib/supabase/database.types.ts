// Types de la base, au format de `supabase gen types typescript`.
// À régénérer après chaque migration : npm run db:types

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      order_items: {
        Row: {
          order_id: string;
          quantity: number;
          sauce_id: string;
        };
        Insert: {
          order_id: string;
          quantity: number;
          sauce_id: string;
        };
        Update: {
          order_id?: string;
          quantity?: number;
          sauce_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_sauce_id_fkey";
            columns: ["sauce_id"];
            isOneToOne: false;
            referencedRelation: "sauces";
            referencedColumns: ["id"];
          },
        ];
      };
      orders: {
        Row: {
          created_at: string;
          free_shipping: boolean;
          id: string;
          palet_count: number;
          plan_id: string;
          price_cents: number;
          source: string | null;
          status: Database["public"]["Enums"]["order_status"];
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          free_shipping: boolean;
          id?: string;
          palet_count: number;
          plan_id: string;
          price_cents: number;
          source?: string | null;
          status?: Database["public"]["Enums"]["order_status"];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          free_shipping?: boolean;
          id?: string;
          palet_count?: number;
          plan_id?: string;
          price_cents?: number;
          source?: string | null;
          status?: Database["public"]["Enums"]["order_status"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "orders_plan_id_fkey";
            columns: ["plan_id"];
            isOneToOne: false;
            referencedRelation: "plans";
            referencedColumns: ["id"];
          },
        ];
      };
      plans: {
        Row: {
          badge: string | null;
          created_at: string;
          description: string;
          free_shipping: boolean;
          id: string;
          is_active: boolean;
          name: string;
          palet_count: number;
          price_cents: number;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          badge?: string | null;
          created_at?: string;
          description: string;
          free_shipping?: boolean;
          id: string;
          is_active?: boolean;
          name: string;
          palet_count: number;
          price_cents: number;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          badge?: string | null;
          created_at?: string;
          description?: string;
          free_shipping?: boolean;
          id?: string;
          is_active?: boolean;
          name?: string;
          palet_count?: number;
          price_cents?: number;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      sauces: {
        Row: {
          category: Database["public"]["Enums"]["sauce_category"];
          color: string;
          created_at: string;
          description: string;
          id: string;
          is_active: boolean;
          name: string;
          pairings: string[];
          sort_order: number;
          tagline: string;
          updated_at: string;
        };
        Insert: {
          category: Database["public"]["Enums"]["sauce_category"];
          color: string;
          created_at?: string;
          description: string;
          id: string;
          is_active?: boolean;
          name: string;
          pairings?: string[];
          sort_order?: number;
          tagline: string;
          updated_at?: string;
        };
        Update: {
          category?: Database["public"]["Enums"]["sauce_category"];
          color?: string;
          created_at?: string;
          description?: string;
          id?: string;
          is_active?: boolean;
          name?: string;
          pairings?: string[];
          sort_order?: number;
          tagline?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      create_draft_order: {
        Args: { p_items: Json; p_plan_id: string; p_source?: string };
        Returns: string;
      };
    };
    Enums: {
      order_status: "draft" | "pending_payment" | "paid" | "cancelled";
      sauce_category: "classique" | "audacieux";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
