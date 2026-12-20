export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admins: {
        Row: {
          created_at: string | null
          email: string
          id: string
          name: string | null
          password_hash: string
          role: Database["public"]["Enums"]["admin_role"]
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          name?: string | null
          password_hash: string
          role?: Database["public"]["Enums"]["admin_role"]
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          name?: string | null
          password_hash?: string
          role?: Database["public"]["Enums"]["admin_role"]
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      bank_accounts: {
        Row: {
          account_holder: string
          account_number: string
          bank_name: string
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_holder: string
          account_number: string
          bank_name: string
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          account_holder?: string
          account_number?: string
          bank_name?: string
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      customer_auth: {
        Row: {
          created_at: string
          customer_id: string
          email: string
          id: string
          last_login: string | null
          password_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          email: string
          id?: string
          last_login?: string | null
          password_hash: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          email?: string
          id?: string
          last_login?: string | null
          password_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_auth_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_credentials: {
        Row: {
          customer_id: string
          plain_password: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          customer_id: string
          plain_password?: string | null
          updated_at?: string
        }
        Update: {
          customer_id?: string
          plain_password?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_credentials_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_identity_verifications: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          ktp_path: string
          legal_name: string
          national_id: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          ktp_path: string
          legal_name: string
          national_id: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          ktp_path?: string
          legal_name?: string
          national_id?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_identity_verifications_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_phone_history: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          label: string | null
          last_used_at: string
          phone_number: string
          use_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          label?: string | null
          last_used_at?: string
          phone_number: string
          use_count?: number
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          label?: string | null
          last_used_at?: string
          phone_number?: string
          use_count?: number
        }
        Relationships: []
      }
      customers: {
        Row: {
          address: string | null
          created_at: string | null
          email: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string | null
          parent_id: string | null
          points: number | null
          points_blocked: boolean | null
          position: Database["public"]["Enums"]["customer_position"] | null
          updated_at: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string | null
          parent_id?: string | null
          points?: number | null
          points_blocked?: boolean | null
          position?: Database["public"]["Enums"]["customer_position"] | null
          updated_at?: string | null
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string | null
          parent_id?: string | null
          points?: number | null
          points_blocked?: boolean | null
          position?: Database["public"]["Enums"]["customer_position"] | null
          updated_at?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customers_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      digiflazz_price_cache: {
        Row: {
          brand: string | null
          buyer_product_status: boolean | null
          buyer_sku_code: string
          category: string | null
          cmd: string | null
          created_at: string
          description: string | null
          end_cut_off: string | null
          id: string
          multi: boolean | null
          price: number
          product_name: string
          seller_name: string | null
          seller_product_status: boolean | null
          start_cut_off: string | null
          stock: number | null
          type: string | null
          unlimited_stock: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          buyer_product_status?: boolean | null
          buyer_sku_code: string
          category?: string | null
          cmd?: string | null
          created_at?: string
          description?: string | null
          end_cut_off?: string | null
          id?: string
          multi?: boolean | null
          price?: number
          product_name: string
          seller_name?: string | null
          seller_product_status?: boolean | null
          start_cut_off?: string | null
          stock?: number | null
          type?: string | null
          unlimited_stock?: boolean | null
          updated_at?: string
        }
        Update: {
          brand?: string | null
          buyer_product_status?: boolean | null
          buyer_sku_code?: string
          category?: string | null
          cmd?: string | null
          created_at?: string
          description?: string | null
          end_cut_off?: string | null
          id?: string
          multi?: boolean | null
          price?: number
          product_name?: string
          seller_name?: string | null
          seller_product_status?: boolean | null
          start_cut_off?: string | null
          stock?: number | null
          type?: string | null
          unlimited_stock?: boolean | null
          updated_at?: string
        }
        Relationships: []
      }
      driver_applications: {
        Row: {
          address: string
          created_at: string
          customer_id: string
          email: string
          id: string
          ktp_path: string
          legal_name: string
          national_id: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          selfie_path: string
          sim_expiry: string
          sim_number: string
          sim_path: string
          sim_type: string
          skck_expiry: string
          skck_number: string
          skck_path: string
          status: string
          stnk_expiry: string
          stnk_number: string
          stnk_path: string
          submitted_at: string
          updated_at: string
          vehicle_make: string
          vehicle_model: string
          vehicle_photo_path: string
          vehicle_plate: string
          vehicle_type: string
          vehicle_year: number
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          customer_id: string
          email: string
          id?: string
          ktp_path: string
          legal_name: string
          national_id: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_path: string
          sim_expiry: string
          sim_number: string
          sim_path: string
          sim_type: string
          skck_expiry: string
          skck_number: string
          skck_path: string
          status?: string
          stnk_expiry: string
          stnk_number: string
          stnk_path: string
          submitted_at?: string
          updated_at?: string
          vehicle_make: string
          vehicle_model: string
          vehicle_photo_path: string
          vehicle_plate: string
          vehicle_type: string
          vehicle_year: number
          whatsapp: string
        }
        Update: {
          address?: string
          created_at?: string
          customer_id?: string
          email?: string
          id?: string
          ktp_path?: string
          legal_name?: string
          national_id?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_path?: string
          sim_expiry?: string
          sim_number?: string
          sim_path?: string
          sim_type?: string
          skck_expiry?: string
          skck_number?: string
          skck_path?: string
          status?: string
          stnk_expiry?: string
          stnk_number?: string
          stnk_path?: string
          submitted_at?: string
          updated_at?: string
          vehicle_make?: string
          vehicle_model?: string
          vehicle_photo_path?: string
          vehicle_plate?: string
          vehicle_type?: string
          vehicle_year?: number
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_applications_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_presence: {
        Row: {
          customer_id: string
          last_seen_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          customer_id: string
          last_seen_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          customer_id?: string
          last_seen_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_presence_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_trips: {
        Row: {
          accepted_at: string | null
          completed_at: string | null
          customer_id: string
          destination_address: string
          destination_latitude: number
          destination_longitude: number
          driver_customer_id: string | null
          id: string
          notes: string | null
          passenger_count: number
          picked_up_at: string | null
          pickup_address: string
          pickup_latitude: number
          pickup_longitude: number
          requested_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          completed_at?: string | null
          customer_id: string
          destination_address: string
          destination_latitude: number
          destination_longitude: number
          driver_customer_id?: string | null
          id?: string
          notes?: string | null
          passenger_count?: number
          picked_up_at?: string | null
          pickup_address: string
          pickup_latitude: number
          pickup_longitude: number
          requested_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          completed_at?: string | null
          customer_id?: string
          destination_address?: string
          destination_latitude?: number
          destination_longitude?: number
          driver_customer_id?: string | null
          id?: string
          notes?: string | null
          passenger_count?: number
          picked_up_at?: string | null
          pickup_address?: string
          pickup_latitude?: number
          pickup_longitude?: number
          requested_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "driver_trips_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "driver_trips_driver_customer_id_fkey"
            columns: ["driver_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      landing_pages: {
        Row: {
          created_at: string
          id: string
          sections_draft: NonNullable<Json>
          sections_published: NonNullable<Json>
          settings_draft: NonNullable<Json>
          settings_published: NonNullable<Json>
          slug: string
          theme_draft: NonNullable<Json>
          theme_published: NonNullable<Json>
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          sections_draft?: NonNullable<Json>
          sections_published?: NonNullable<Json>
          settings_draft?: NonNullable<Json>
          settings_published?: NonNullable<Json>
          slug: string
          theme_draft?: NonNullable<Json>
          theme_published?: NonNullable<Json>
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          sections_draft?: NonNullable<Json>
          sections_published?: NonNullable<Json>
          settings_draft?: NonNullable<Json>
          settings_published?: NonNullable<Json>
          slug?: string
          theme_draft?: NonNullable<Json>
          theme_published?: NonNullable<Json>
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      login_attempts: {
        Row: {
          attempted_at: string | null
          email: string
          id: string
          ip_address: string | null
          success: boolean | null
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string | null
          email: string
          id?: string
          ip_address?: string | null
          success?: boolean | null
        }
        Update: {
          attempted_at?: string | null
          email?: string
          id?: string
          ip_address?: string | null
          success?: boolean | null
        }
        Relationships: []
      }
      merchant_auth: {
        Row: {
          created_at: string
          email: string
          id: string
          last_login: string | null
          merchant_id: string
          password_hash: string
          role: Database["public"]["Enums"]["merchant_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          last_login?: string | null
          merchant_id: string
          password_hash: string
          role?: Database["public"]["Enums"]["merchant_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          last_login?: string | null
          merchant_id?: string
          password_hash?: string
          role?: Database["public"]["Enums"]["merchant_role"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_auth_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_products: {
        Row: {
          allow_qty_decimal: boolean
          category: string
          cost_price: number | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          item_type: string
          merchant_id: string
          min_qty: number | null
          name: string
          point_price: number | null
          price: number
          stock: number
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_qty_decimal?: boolean
          category?: string
          cost_price?: number | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          item_type?: string
          merchant_id: string
          min_qty?: number | null
          name: string
          point_price?: number | null
          price?: number
          stock?: number
          unit?: string
          updated_at?: string
        }
        Update: {
          allow_qty_decimal?: boolean
          category?: string
          cost_price?: number | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          item_type?: string
          merchant_id?: string
          min_qty?: number | null
          name?: string
          point_price?: number | null
          price?: number
          stock?: number
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_products_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_transactions: {
        Row: {
          created_at: string
          customer_id: string | null
          customer_name: string | null
          customer_points_earned: number
          id: string
          laryzo_fee: number
          merchant_id: string
          merchant_price: number
          notes: string | null
          price: number
          product_id: string | null
          product_name: string
          qty: number
          qty_decimal: number | null
          total: number
          unit: string | null
          updated_at: string
          wallet_used: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          customer_name?: string | null
          customer_points_earned?: number
          id?: string
          laryzo_fee?: number
          merchant_id: string
          merchant_price?: number
          notes?: string | null
          price?: number
          product_id?: string | null
          product_name: string
          qty?: number
          qty_decimal?: number | null
          total?: number
          unit?: string | null
          updated_at?: string
          wallet_used?: number
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          customer_name?: string | null
          customer_points_earned?: number
          id?: string
          laryzo_fee?: number
          merchant_id?: string
          merchant_price?: number
          notes?: string | null
          price?: number
          product_id?: string | null
          product_name?: string
          qty?: number
          qty_decimal?: number | null
          total?: number
          unit?: string | null
          updated_at?: string
          wallet_used?: number
        }
        Relationships: [
          {
            foreignKeyName: "merchant_transactions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_transactions_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_transactions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "merchant_products"
            referencedColumns: ["id"]
          },
        ]
      }
      merchants: {
        Row: {
          business_address: string | null
          business_name: string | null
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          name: string
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          business_address?: string | null
          business_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          business_address?: string | null
          business_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      orders: {
        Row: {
          admin_notes: string | null
          created_at: string
          customer_confirmed_at: string | null
          customer_id: string
          delivery_address: string | null
          delivery_latitude: number | null
          delivery_longitude: number | null
          delivery_notes: string | null
          delivery_status: string | null
          delivery_type: string
          digiflazz_message: string | null
          digiflazz_sn: string | null
          digiflazz_status: string | null
          driver_assigned_at: string | null
          driver_customer_id: string | null
          estimated_distance_km: number | null
          estimated_shipping_cost: number | null
          id: string
          input_value: string | null
          item_notes: string | null
          merchant_id: string | null
          order_type: string
          pickup_address: string | null
          points_debited_at: string | null
          points_earned: number
          points_used: number
          processed_at: string | null
          product_id: string | null
          product_name: string | null
          qty_decimal: number | null
          ref_id: string | null
          shipping_address: string | null
          shipping_status: string | null
          status: string
          tracking_number: string | null
          unit: string | null
          updated_at: string
          wallet_used: number
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          customer_confirmed_at?: string | null
          customer_id: string
          delivery_address?: string | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          delivery_notes?: string | null
          delivery_status?: string | null
          delivery_type?: string
          digiflazz_message?: string | null
          digiflazz_sn?: string | null
          digiflazz_status?: string | null
          driver_assigned_at?: string | null
          driver_customer_id?: string | null
          estimated_distance_km?: number | null
          estimated_shipping_cost?: number | null
          id?: string
          input_value?: string | null
          item_notes?: string | null
          merchant_id?: string | null
          order_type?: string
          pickup_address?: string | null
          points_debited_at?: string | null
          points_earned?: number
          points_used?: number
          processed_at?: string | null
          product_id?: string | null
          product_name?: string | null
          qty_decimal?: number | null
          ref_id?: string | null
          shipping_address?: string | null
          shipping_status?: string | null
          status?: string
          tracking_number?: string | null
          unit?: string | null
          updated_at?: string
          wallet_used?: number
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          customer_confirmed_at?: string | null
          customer_id?: string
          delivery_address?: string | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          delivery_notes?: string | null
          delivery_status?: string | null
          delivery_type?: string
          digiflazz_message?: string | null
          digiflazz_sn?: string | null
          digiflazz_status?: string | null
          driver_assigned_at?: string | null
          driver_customer_id?: string | null
          estimated_distance_km?: number | null
          estimated_shipping_cost?: number | null
          id?: string
          input_value?: string | null
          item_notes?: string | null
          merchant_id?: string | null
          order_type?: string
          pickup_address?: string | null
          points_debited_at?: string | null
          points_earned?: number
          points_used?: number
          processed_at?: string | null
          product_id?: string | null
          product_name?: string | null
          qty_decimal?: number | null
          ref_id?: string | null
          shipping_address?: string | null
          shipping_status?: string | null
          status?: string
          tracking_number?: string | null
          unit?: string | null
          updated_at?: string
          wallet_used?: number
        }
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_driver_customer_id_fkey"
            columns: ["driver_customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["id"]
          },
        ]
      }
      password_reset_tokens: {
        Row: {
          admin_id: string
          attempts: number
          created_at: string
          email: string
          expires_at: string
          id: string
          token: string
          used: boolean
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          attempts?: number
          created_at?: string
          email: string
          expires_at: string
          id?: string
          token: string
          used?: boolean
        }
        Update: {
          admin_id?: string
          attempts?: number
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          token?: string
          used?: boolean
        }
        Relationships: []
      }
      point_history: {
        Row: {
          created_at: string | null
          description: string | null
          from_customer: string | null
          id: string
          level: number | null
          points: number | null
          product_code: string | null
          to_customer: string | null
          transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          from_customer?: string | null
          id?: string
          level?: number | null
          points?: number | null
          product_code?: string | null
          to_customer?: string | null
          transaction_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          from_customer?: string | null
          id?: string
          level?: number | null
          points?: number | null
          product_code?: string | null
          to_customer?: string | null
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "point_history_from_customer_fkey"
            columns: ["from_customer"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "point_history_to_customer_fkey"
            columns: ["to_customer"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "point_history_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          cost_price: number
          created_at: string
          description: string | null
          digiflazz_sku: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          point_price: number
          ppob_type: string | null
          requires_input: string | null
          requires_shipping: boolean
          stock: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cost_price?: number
          created_at?: string
          description?: string | null
          digiflazz_sku?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          point_price?: number
          ppob_type?: string | null
          requires_input?: string | null
          requires_shipping?: boolean
          stock?: number
          type: string
          updated_at?: string
        }
        Update: {
          cost_price?: number
          created_at?: string
          description?: string | null
          digiflazz_sku?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          point_price?: number
          ppob_type?: string | null
          requires_input?: string | null
          requires_shipping?: boolean
          stock?: number
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      promo_reservations: {
        Row: {
          created_at: string
          followed_up_at: string | null
          id: string
          name: string
          notes: string | null
          package: string
          pay_date: string
          status: string
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          followed_up_at?: string | null
          id?: string
          name: string
          notes?: string | null
          package: string
          pay_date: string
          status?: string
          updated_at?: string
          whatsapp: string
        }
        Update: {
          created_at?: string
          followed_up_at?: string | null
          id?: string
          name?: string
          notes?: string | null
          package?: string
          pay_date?: string
          status?: string
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      satellite_api_keys: {
        Row: {
          client_name: string
          created_at: string | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          key_hash: string
          last_used_at: string | null
          request_count: number | null
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          key_hash: string
          last_used_at?: string | null
          request_count?: number | null
        }
        Update: {
          client_name?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          key_hash?: string
          last_used_at?: string | null
          request_count?: number | null
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      topup_requests: {
        Row: {
          admin_notes: string | null
          amount: number
          bank_account_id: string | null
          bank_snapshot: Json | null
          created_at: string
          customer_confirmed_at: string | null
          customer_id: string
          id: string
          processed_at: string | null
          processed_by: string | null
          status: string
          transfer_amount: number
          unique_code: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          bank_account_id?: string | null
          bank_snapshot?: Json | null
          created_at?: string
          customer_confirmed_at?: string | null
          customer_id: string
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          transfer_amount: number
          unique_code: number
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          bank_account_id?: string | null
          bank_snapshot?: Json | null
          created_at?: string
          customer_confirmed_at?: string | null
          customer_id?: string
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          transfer_amount?: number
          unique_code?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "topup_requests_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          created_at: string | null
          customer_id: string | null
          harga_konsumen: number | null
          harga_pokok: number | null
          id: string
          margin: number | null
          product_code: string | null
          product_name: string | null
          product_type: string | null
          qty: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_id?: string | null
          harga_konsumen?: number | null
          harga_pokok?: number | null
          id?: string
          margin?: number | null
          product_code?: string | null
          product_name?: string | null
          product_type?: string | null
          qty?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          customer_id?: string | null
          harga_konsumen?: number | null
          harga_pokok?: number | null
          id?: string
          margin?: number | null
          product_code?: string | null
          product_name?: string | null
          product_type?: string | null
          qty?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transactions_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_balances: {
        Row: {
          balance: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
          user_type: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
          user_type?: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          user_type?: string
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          reference_order_id: string | null
          type: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          reference_order_id?: string | null
          type?: string
          wallet_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          reference_order_id?: string | null
          type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_reference_order_id_fkey"
            columns: ["reference_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_transactions_reference_order_id_fkey"
            columns: ["reference_order_id"]
            isOneToOne: false
            referencedRelation: "orders_customer_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallet_balances"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_attempts: {
        Row: {
          attempted_at: string
          id: string
          ip_address: string | null
          ref_id: string | null
          success: boolean
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          id?: string
          ip_address?: string | null
          ref_id?: string | null
          success?: boolean
        }
        Update: {
          attempted_at?: string
          id?: string
          ip_address?: string | null
          ref_id?: string | null
          success?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      orders_customer_view: {
        Row: {
          created_at: string | null
          customer_confirmed_at: string | null
          customer_id: string | null
          delivery_address: string | null
          delivery_latitude: number | null
          delivery_longitude: number | null
          delivery_notes: string | null
          delivery_status: string | null
          delivery_type: string | null
          digiflazz_message: string | null
          digiflazz_sn: string | null
          digiflazz_status: string | null
          estimated_distance_km: number | null
          estimated_shipping_cost: number | null
          id: string | null
          input_value: string | null
          item_notes: string | null
          merchant_id: string | null
          order_type: string | null
          pickup_address: string | null
          points_earned: number | null
          points_used: number | null
          processed_at: string | null
          product_id: string | null
          product_name: string | null
          product_type: string | null
          ref_id: string | null
          shipping_address: string | null
          shipping_status: string | null
          status: string | null
          tracking_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products_public"
            referencedColumns: ["id"]
          },
        ]
      }
      products_public: {
        Row: {
          description: string | null
          id: string | null
          image_url: string | null
          is_active: boolean | null
          name: string | null
          point_price: number | null
          ppob_type: string | null
          requires_input: string | null
          requires_shipping: boolean | null
          stock: number | null
          type: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string | null
          image_url?: string | null
          is_active?: boolean | null
          name?: string | null
          point_price?: number | null
          ppob_type?: string | null
          requires_input?: string | null
          requires_shipping?: boolean | null
          stock?: number | null
          type?: string | null
        }
        Update: {
          description?: string | null
          id?: string | null
          image_url?: string | null
          is_active?: boolean | null
          name?: string | null
          point_price?: number | null
          ppob_type?: string | null
          requires_input?: string | null
          requires_shipping?: boolean | null
          stock?: number | null
          type?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      assign_order_to_driver: {
        Args: { _driver_customer_id: string; _order_id: string }
        Returns: Json
      }
      assign_trip_to_driver: {
        Args: { _driver_customer_id: string; _trip_id: string }
        Returns: Json
      }
      create_customer_with_bfs_slot: {
        Args: { _email?: string; _name: string; _whatsapp?: string }
        Returns: {
          address: string | null
          created_at: string | null
          email: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string | null
          parent_id: string | null
          points: number | null
          points_blocked: boolean | null
          position: Database["public"]["Enums"]["customer_position"] | null
          updated_at: string | null
          whatsapp: string | null
        }
        SetofOptions: {
          from: "*"
          to: "customers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      distribute_transaction_points: {
        Args: { _transaction_id: string }
        Returns: Json
      }
      get_current_customer_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_current_merchant_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_landing_page_published: {
        Args: { page_slug: string }
        Returns: {
          sections_published: Json
          settings_published: Json
          slug: string
          theme_published: Json
          title: string
        }[]
      }
      get_public_merchants: {
        Args: { ids: string[] }
        Returns: {
          business_address: string
          business_name: string
          created_at: string
          id: string
          is_active: boolean
          latitude: number
          logo_url: string
          longitude: number
          name: string
        }[]
      }
      increment_customer_points: {
        Args: { customer_uuid: string; points_to_add: number }
        Returns: boolean
      }
      is_authenticated_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_authenticated_customer: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_authenticated_merchant: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_merchant_super_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      merchant_get_customer_names: {
        Args: { ids: string[] }
        Returns: {
          id: string
          name: string
        }[]
      }
      merchant_search_customer: {
        Args: { query: string }
        Returns: {
          email: string
          id: string
          name: string
          points: number
          whatsapp: string
        }[]
      }
      recalculate_all_transaction_points: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      refund_points_for_order: { Args: { _order_id: string }; Returns: boolean }
      spend_points_for_order: { Args: { _order_id: string }; Returns: boolean }
      update_driver_order_status: {
        Args: {
          _driver_customer_id: string
          _new_status: string
          _order_id: string
        }
        Returns: Json
      }
      update_driver_trip_status: {
        Args: {
          _driver_customer_id: string
          _new_status: string
          _trip_id: string
        }
        Returns: Json
      }
    }
    Enums: {
      admin_role: "admin" | "super_admin"
      customer_position: "left" | "right"
      merchant_role: "super_admin" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      admin_role: ["admin", "super_admin"],
      customer_position: ["left", "right"],
      merchant_role: ["super_admin", "admin"],
    },
  },
} as const
