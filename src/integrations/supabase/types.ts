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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      account_audit_log: {
        Row: {
          account_id: string
          action: string
          actor_id: string | null
          created_at: string
          from_status:
            | Database["public"]["Enums"]["discovered_account_status"]
            | null
          id: string
          meta: NonNullable<Json>
          to_status:
            | Database["public"]["Enums"]["discovered_account_status"]
            | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          action: string
          actor_id?: string | null
          created_at?: string
          from_status?:
            | Database["public"]["Enums"]["discovered_account_status"]
            | null
          id?: string
          meta?: NonNullable<Json>
          to_status?:
            | Database["public"]["Enums"]["discovered_account_status"]
            | null
        }
        Update: {
          account_id?: string
          action?: string
          actor_id?: string | null
          created_at?: string
          from_status?:
            | Database["public"]["Enums"]["discovered_account_status"]
            | null
          id?: string
          meta?: NonNullable<Json>
          to_status?:
            | Database["public"]["Enums"]["discovered_account_status"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "account_audit_log_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "discovered_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      account_verifications: {
        Row: {
          account_id: string
          code: string | null
          created_at: string
          evidence: NonNullable<Json>
          expires_at: string | null
          id: string
          method: Database["public"]["Enums"]["verification_method"]
          reviewer_id: string | null
          state: Database["public"]["Enums"]["verification_state"]
          updated_at: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          code?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          expires_at?: string | null
          id?: string
          method: Database["public"]["Enums"]["verification_method"]
          reviewer_id?: string | null
          state?: Database["public"]["Enums"]["verification_state"]
          updated_at?: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          account_id?: string
          code?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          expires_at?: string | null
          id?: string
          method?: Database["public"]["Enums"]["verification_method"]
          reviewer_id?: string | null
          state?: Database["public"]["Enums"]["verification_state"]
          updated_at?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "account_verifications_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "discovered_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_assessment_audit: {
        Row: {
          action: string
          actor_id: string | null
          assessment_id: string | null
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          assessment_id?: string | null
          created_at?: string
          id?: never
        }
        Update: {
          action?: string
          actor_id?: string | null
          assessment_id?: string | null
          created_at?: string
          id?: never
        }
        Relationships: [
          {
            foreignKeyName: "agent_assessment_audit_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "agent_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_assessment_handoffs: {
        Row: {
          assessment_id: string
          claimed_at: string | null
          claimed_by: string | null
          expires_at: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          claimed_at?: string | null
          claimed_by?: string | null
          expires_at: string
          token_hash: string
        }
        Update: {
          assessment_id?: string
          claimed_at?: string | null
          claimed_by?: string | null
          expires_at?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_assessment_handoffs_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: true
            referencedRelation: "agent_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_assessments: {
        Row: {
          agent_id: string
          artist_name: string
          client_user_id: string | null
          conversion_status: string
          created_at: string
          dedup_key: string
          discovery: Json | null
          id: string
          image_url: string | null
          official_profile_url: string | null
          policy_snapshot: Json | null
          pricing: Json | null
          reason: string | null
          signals: Json | null
          stage: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          artist_name: string
          client_user_id?: string | null
          conversion_status?: string
          created_at?: string
          dedup_key: string
          discovery?: Json | null
          id?: string
          image_url?: string | null
          official_profile_url?: string | null
          policy_snapshot?: Json | null
          pricing?: Json | null
          reason?: string | null
          signals?: Json | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Update: {
          agent_id?: string
          artist_name?: string
          client_user_id?: string | null
          conversion_status?: string
          created_at?: string
          dedup_key?: string
          discovery?: Json | null
          id?: string
          image_url?: string | null
          official_profile_url?: string | null
          policy_snapshot?: Json | null
          pricing?: Json | null
          reason?: string | null
          signals?: Json | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      agent_memberships: {
        Row: {
          active: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_pricing_policy: {
        Row: {
          annual_per_domain: number
          base_annual: number
          enabled: boolean
          hourly_review_rate: number
          id: boolean
          minimum_domains: number
          minimum_pages: number
          range_margin: number
          review_minutes_per_page_month: number
          version: number
        }
        ComputedFields: never
        Insert: {
          annual_per_domain?: number
          base_annual?: number
          enabled?: boolean
          hourly_review_rate?: number
          id?: boolean
          minimum_domains?: number
          minimum_pages?: number
          range_margin?: number
          review_minutes_per_page_month?: number
          version?: number
        }
        Update: {
          annual_per_domain?: number
          base_annual?: number
          enabled?: boolean
          hourly_review_rate?: number
          id?: boolean
          minimum_domains?: number
          minimum_pages?: number
          range_margin?: number
          review_minutes_per_page_month?: number
          version?: number
        }
        Relationships: []
      }
      api_usage: {
        Row: {
          cost_usd: number
          created_at: string
          id: string
          job_id: string | null
          metadata: NonNullable<Json>
          provider: string
          unit_type: string
          units: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost_usd?: number
          created_at?: string
          id?: string
          job_id?: string | null
          metadata?: NonNullable<Json>
          provider: string
          unit_type: string
          units?: number
          user_id: string
        }
        Update: {
          cost_usd?: number
          created_at?: string
          id?: string
          job_id?: string | null
          metadata?: NonNullable<Json>
          provider?: string
          unit_type?: string
          units?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_usage_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      approved_source_takedown_log: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          enforcement_case_id: string | null
          id: string
          reason: string | null
          user_id: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          actor_id: string
          created_at?: string
          enforcement_case_id?: string | null
          id?: string
          reason?: string | null
          user_id: string
          video_id: string
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          enforcement_case_id?: string | null
          id?: string
          reason?: string | null
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "approved_source_takedown_log_enforcement_case_id_fkey"
            columns: ["enforcement_case_id"]
            isOneToOne: false
            referencedRelation: "enforcement_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approved_source_takedown_log_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "approved_source_videos"
            referencedColumns: ["id"]
          },
        ]
      }
      approved_source_videos: {
        Row: {
          analysis_error: string | null
          analysis_status: string
          analyzed_at: string | null
          automated_finding_evidence_id: string | null
          classification: string | null
          created_at: string
          description: string | null
          face_match: boolean | null
          face_similarity: number | null
          id: string
          is_synthetic: boolean | null
          published_at: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          source_id: string
          synthetic_confidence: number | null
          thumbnail_url: string | null
          title: string | null
          url: string | null
          user_id: string
          youtube_video_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_error?: string | null
          analysis_status?: string
          analyzed_at?: string | null
          automated_finding_evidence_id?: string | null
          classification?: string | null
          created_at?: string
          description?: string | null
          face_match?: boolean | null
          face_similarity?: number | null
          id?: string
          is_synthetic?: boolean | null
          published_at?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id: string
          synthetic_confidence?: number | null
          thumbnail_url?: string | null
          title?: string | null
          url?: string | null
          user_id: string
          youtube_video_id: string
        }
        Update: {
          analysis_error?: string | null
          analysis_status?: string
          analyzed_at?: string | null
          automated_finding_evidence_id?: string | null
          classification?: string | null
          created_at?: string
          description?: string | null
          face_match?: boolean | null
          face_similarity?: number | null
          id?: string
          is_synthetic?: boolean | null
          published_at?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string
          synthetic_confidence?: number | null
          thumbnail_url?: string | null
          title?: string | null
          url?: string | null
          user_id?: string
          youtube_video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "approved_source_videos_automated_finding_evidence_id_fkey"
            columns: ["automated_finding_evidence_id"]
            isOneToOne: false
            referencedRelation: "automated_finding_evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approved_source_videos_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "approved_youtube_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      approved_youtube_sources: {
        Row: {
          channel_title: string | null
          created_at: string
          id: string
          input_url: string
          last_error: string | null
          last_polled_at: string | null
          next_poll_at: string | null
          source_kind: string
          status: string
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          uploads_playlist_id: string | null
          user_id: string
          youtube_channel_id: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          channel_title?: string | null
          created_at?: string
          id?: string
          input_url: string
          last_error?: string | null
          last_polled_at?: string | null
          next_poll_at?: string | null
          source_kind: string
          status?: string
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          uploads_playlist_id?: string | null
          user_id: string
          youtube_channel_id?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          channel_title?: string | null
          created_at?: string
          id?: string
          input_url?: string
          last_error?: string | null
          last_polled_at?: string | null
          next_poll_at?: string | null
          source_kind?: string
          status?: string
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          uploads_playlist_id?: string | null
          user_id?: string
          youtube_channel_id?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      asset_discovery_jobs: {
        Row: {
          candidates_discovered: number
          candidates_fetched: number
          candidates_rejected: number
          candidates_verified: number
          completed_at: string | null
          created_at: string
          diagnostics: NonNullable<Json>
          error: string | null
          id: string
          matches_created: number
          protected_asset_id: string
          scan_id: string | null
          stage: string
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          candidates_discovered?: number
          candidates_fetched?: number
          candidates_rejected?: number
          candidates_verified?: number
          completed_at?: string | null
          created_at?: string
          diagnostics?: NonNullable<Json>
          error?: string | null
          id?: string
          matches_created?: number
          protected_asset_id: string
          scan_id?: string | null
          stage?: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          candidates_discovered?: number
          candidates_fetched?: number
          candidates_rejected?: number
          candidates_verified?: number
          completed_at?: string | null
          created_at?: string
          diagnostics?: NonNullable<Json>
          error?: string | null
          id?: string
          matches_created?: number
          protected_asset_id?: string
          scan_id?: string | null
          stage?: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_discovery_jobs_protected_asset_id_fkey"
            columns: ["protected_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_discovery_jobs_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_enforcement_settings: {
        Row: {
          asset_id: string
          created_at: string
          id: string
          production_enforcement_approved: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          created_at?: string
          id?: string
          production_enforcement_approved?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          id?: string
          production_enforcement_approved?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      asset_verification_events: {
        Row: {
          asset_id: string | null
          created_at: string
          event: string
          id: string
          payload: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_id?: string | null
          created_at?: string
          event: string
          id?: string
          payload?: Json | null
          user_id: string
        }
        Update: {
          asset_id?: string | null
          created_at?: string
          event?: string
          id?: string
          payload?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_verification_events_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "digital_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      authorization_admin_reviews: {
        Row: {
          authorization_id: string
          decided_at: string
          decision: string
          id: string
          notes: string | null
          reviewer_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          authorization_id: string
          decided_at?: string
          decision: string
          id?: string
          notes?: string | null
          reviewer_id?: string | null
          user_id: string
        }
        Update: {
          authorization_id?: string
          decided_at?: string
          decision?: string
          id?: string
          notes?: string | null
          reviewer_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "authorization_admin_reviews_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "client_authorizations"
            referencedColumns: ["id"]
          },
        ]
      }
      authorization_audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          ip_address: string | null
          payload: Json | null
          target: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          payload?: Json | null
          target?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          payload?: Json | null
          target?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      authorization_documents: {
        Row: {
          authorization_id: string
          created_at: string
          id: string
          kind: string
          s3_key: string
          sha256: string | null
          user_id: string
          version: number | null
        }
        ComputedFields: never
        Insert: {
          authorization_id: string
          created_at?: string
          id?: string
          kind: string
          s3_key: string
          sha256?: string | null
          user_id: string
          version?: number | null
        }
        Update: {
          authorization_id?: string
          created_at?: string
          id?: string
          kind?: string
          s3_key?: string
          sha256?: string | null
          user_id?: string
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "authorization_documents_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "client_authorizations"
            referencedColumns: ["id"]
          },
        ]
      }
      authorization_records: {
        Row: {
          active: boolean
          authorization_level: Database["public"]["Enums"]["authorization_level_enum"]
          consent_version: string
          consents: NonNullable<Json>
          created_at: string
          id: string
          ip_address: string | null
          legal_name: string
          onboarding_version: string
          signature_hash: string
          signature_text: string
          signed_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          authorization_level: Database["public"]["Enums"]["authorization_level_enum"]
          consent_version: string
          consents: NonNullable<Json>
          created_at?: string
          id?: string
          ip_address?: string | null
          legal_name: string
          onboarding_version: string
          signature_hash: string
          signature_text: string
          signed_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          active?: boolean
          authorization_level?: Database["public"]["Enums"]["authorization_level_enum"]
          consent_version?: string
          consents?: NonNullable<Json>
          created_at?: string
          id?: string
          ip_address?: string | null
          legal_name?: string
          onboarding_version?: string
          signature_hash?: string
          signature_text?: string
          signed_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      authorization_scopes: {
        Row: {
          authorization_id: string
          created_at: string
          granted: boolean
          id: string
          scope_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          authorization_id: string
          created_at?: string
          granted?: boolean
          id?: string
          scope_key: string
          user_id: string
        }
        Update: {
          authorization_id?: string
          created_at?: string
          granted?: boolean
          id?: string
          scope_key?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "authorization_scopes_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "client_authorizations"
            referencedColumns: ["id"]
          },
        ]
      }
      authorization_signatures: {
        Row: {
          auth_number: string | null
          authorization_id: string
          client_id: string | null
          consent_accepted: boolean
          consent_text: string | null
          created_at: string
          device_metadata: Json | null
          document_sha256: string | null
          drawn_signature_svg: string | null
          id: string
          ip_address: string | null
          otp_verified_at: string | null
          role_title: string | null
          signature_method: string | null
          signature_sha256: string | null
          signed_at: string | null
          signer_email: string | null
          status: Database["public"]["Enums"]["signature_status"]
          typed_name: string | null
          user_agent: string | null
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          auth_number?: string | null
          authorization_id: string
          client_id?: string | null
          consent_accepted?: boolean
          consent_text?: string | null
          created_at?: string
          device_metadata?: Json | null
          document_sha256?: string | null
          drawn_signature_svg?: string | null
          id?: string
          ip_address?: string | null
          otp_verified_at?: string | null
          role_title?: string | null
          signature_method?: string | null
          signature_sha256?: string | null
          signed_at?: string | null
          signer_email?: string | null
          status?: Database["public"]["Enums"]["signature_status"]
          typed_name?: string | null
          user_agent?: string | null
          user_id: string
          version: number
        }
        Update: {
          auth_number?: string | null
          authorization_id?: string
          client_id?: string | null
          consent_accepted?: boolean
          consent_text?: string | null
          created_at?: string
          device_metadata?: Json | null
          document_sha256?: string | null
          drawn_signature_svg?: string | null
          id?: string
          ip_address?: string | null
          otp_verified_at?: string | null
          role_title?: string | null
          signature_method?: string | null
          signature_sha256?: string | null
          signed_at?: string | null
          signer_email?: string | null
          status?: Database["public"]["Enums"]["signature_status"]
          typed_name?: string | null
          user_agent?: string | null
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "authorization_signatures_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "client_authorizations"
            referencedColumns: ["id"]
          },
        ]
      }
      authorization_versions: {
        Row: {
          authorization_id: string
          created_at: string
          id: string
          snapshot: NonNullable<Json>
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          authorization_id: string
          created_at?: string
          id?: string
          snapshot: NonNullable<Json>
          user_id: string
          version: number
        }
        Update: {
          authorization_id?: string
          created_at?: string
          id?: string
          snapshot?: NonNullable<Json>
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "authorization_versions_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "client_authorizations"
            referencedColumns: ["id"]
          },
        ]
      }
      automated_finding_evidence: {
        Row: {
          canonical_url: string | null
          capture_error: string | null
          captured_at: string
          content_length: number | null
          content_type: string | null
          evidence_status: string
          finding_id: string
          finding_source_table: string
          http_status: number | null
          id: string
          media_sha256: string | null
          media_type: string | null
          module_key: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          capture_error?: string | null
          captured_at?: string
          content_length?: number | null
          content_type?: string | null
          evidence_status: string
          finding_id: string
          finding_source_table: string
          http_status?: number | null
          id?: string
          media_sha256?: string | null
          media_type?: string | null
          module_key: string
          url: string
          user_id: string
        }
        Update: {
          canonical_url?: string | null
          capture_error?: string | null
          captured_at?: string
          content_length?: number | null
          content_type?: string | null
          evidence_status?: string
          finding_id?: string
          finding_source_table?: string
          http_status?: number | null
          id?: string
          media_sha256?: string | null
          media_type?: string | null
          module_key?: string
          url?: string
          user_id?: string
        }
        Relationships: []
      }
      automated_finding_evidence_captures: {
        Row: {
          canonical_url: string | null
          capture_error: string | null
          captured_at: string
          content_length: number | null
          content_type: string | null
          evidence_id: string
          evidence_status: string
          http_status: number | null
          id: string
          media_sha256: string | null
          media_type: string | null
          module_key: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          capture_error?: string | null
          captured_at?: string
          content_length?: number | null
          content_type?: string | null
          evidence_id: string
          evidence_status: string
          http_status?: number | null
          id?: string
          media_sha256?: string | null
          media_type?: string | null
          module_key: string
          url: string
          user_id: string
        }
        Update: {
          canonical_url?: string | null
          capture_error?: string | null
          captured_at?: string
          content_length?: number | null
          content_type?: string | null
          evidence_id?: string
          evidence_status?: string
          http_status?: number | null
          id?: string
          media_sha256?: string | null
          media_type?: string | null
          module_key?: string
          url?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automated_finding_evidence_captures_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "automated_finding_evidence"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_events: {
        Row: {
          created_at: string
          duration_ms: number | null
          event: string
          id: string
          job_id: string
          payload_json: NonNullable<Json>
          platform: Database["public"]["Enums"]["automation_platform"] | null
          result: string | null
          screenshot_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          event: string
          id?: string
          job_id: string
          payload_json?: NonNullable<Json>
          platform?: Database["public"]["Enums"]["automation_platform"] | null
          result?: string | null
          screenshot_path?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          event?: string
          id?: string
          job_id?: string
          payload_json?: NonNullable<Json>
          platform?: Database["public"]["Enums"]["automation_platform"] | null
          result?: string | null
          screenshot_path?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_events_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "automation_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_jobs: {
        Row: {
          adapter: Database["public"]["Enums"]["automation_adapter"]
          attempts: number
          cdp_expires_at: string | null
          cdp_ws_url: string | null
          completed_at: string | null
          created_at: string
          enforcement_request_id: string
          error_json: Json | null
          id: string
          input_json: NonNullable<Json>
          last_screenshot_path: string | null
          platform: Database["public"]["Enums"]["automation_platform"]
          review_bundle_path: string | null
          review_summary_json: Json | null
          started_at: string | null
          status: Database["public"]["Enums"]["automation_job_status"]
          updated_at: string
          user_id: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          adapter: Database["public"]["Enums"]["automation_adapter"]
          attempts?: number
          cdp_expires_at?: string | null
          cdp_ws_url?: string | null
          completed_at?: string | null
          created_at?: string
          enforcement_request_id: string
          error_json?: Json | null
          id?: string
          input_json?: NonNullable<Json>
          last_screenshot_path?: string | null
          platform: Database["public"]["Enums"]["automation_platform"]
          review_bundle_path?: string | null
          review_summary_json?: Json | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["automation_job_status"]
          updated_at?: string
          user_id: string
          worker_id?: string | null
        }
        Update: {
          adapter?: Database["public"]["Enums"]["automation_adapter"]
          attempts?: number
          cdp_expires_at?: string | null
          cdp_ws_url?: string | null
          completed_at?: string | null
          created_at?: string
          enforcement_request_id?: string
          error_json?: Json | null
          id?: string
          input_json?: NonNullable<Json>
          last_screenshot_path?: string | null
          platform?: Database["public"]["Enums"]["automation_platform"]
          review_bundle_path?: string | null
          review_summary_json?: Json | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["automation_job_status"]
          updated_at?: string
          user_id?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automation_jobs_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      biometric_consents: {
        Row: {
          consent_version: string
          consents: NonNullable<Json>
          id: string
          ip_address: string | null
          revoked_at: string | null
          signed_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_version: string
          consents: NonNullable<Json>
          id?: string
          ip_address?: string | null
          revoked_at?: string | null
          signed_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          consent_version?: string
          consents?: NonNullable<Json>
          id?: string
          ip_address?: string | null
          revoked_at?: string | null
          signed_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      business_aliases: {
        Row: {
          alias: string
          alias_type: string
          business_profile_id: string
          created_at: string
          id: string
          language: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          alias_type?: string
          business_profile_id: string
          created_at?: string
          id?: string
          language?: string | null
          user_id: string
        }
        Update: {
          alias?: string
          alias_type?: string
          business_profile_id?: string
          created_at?: string
          id?: string
          language?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_aliases_business_profile_id_fkey"
            columns: ["business_profile_id"]
            isOneToOne: false
            referencedRelation: "business_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_place_selections: {
        Row: {
          business_profile_id: string
          display_name: string | null
          formatted_address: string | null
          google_place_id: string
          id: string
          raw: NonNullable<Json>
          scan_scope: string
          selected_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_profile_id: string
          display_name?: string | null
          formatted_address?: string | null
          google_place_id: string
          id?: string
          raw?: NonNullable<Json>
          scan_scope?: string
          selected_at?: string
          user_id: string
        }
        Update: {
          business_profile_id?: string
          display_name?: string | null
          formatted_address?: string | null
          google_place_id?: string
          id?: string
          raw?: NonNullable<Json>
          scan_scope?: string
          selected_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_place_selections_business_profile_id_fkey"
            columns: ["business_profile_id"]
            isOneToOne: false
            referencedRelation: "business_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_profiles: {
        Row: {
          abbreviations: string[]
          address: string | null
          branch_names: string[]
          business_status: string | null
          category: string | null
          city: string | null
          client_id: string | null
          confirmed_at: string | null
          country: string | null
          created_at: string
          executives: string[]
          google_maps_url: string | null
          google_place_id: string | null
          id: string
          industry: string | null
          languages: string[]
          latitude: number | null
          locked: boolean
          logo_url: string | null
          longitude: number | null
          official_business_name: string
          parent_company: string | null
          phone: string | null
          place_payload: NonNullable<Json>
          place_source: string
          previous_names: string[]
          products: string[]
          rating: number | null
          region: string | null
          review_count: number | null
          scan_scope: string
          selected_location: string | null
          trading_name: string | null
          updated_at: string
          user_id: string
          website_domain: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          abbreviations?: string[]
          address?: string | null
          branch_names?: string[]
          business_status?: string | null
          category?: string | null
          city?: string | null
          client_id?: string | null
          confirmed_at?: string | null
          country?: string | null
          created_at?: string
          executives?: string[]
          google_maps_url?: string | null
          google_place_id?: string | null
          id?: string
          industry?: string | null
          languages?: string[]
          latitude?: number | null
          locked?: boolean
          logo_url?: string | null
          longitude?: number | null
          official_business_name: string
          parent_company?: string | null
          phone?: string | null
          place_payload?: NonNullable<Json>
          place_source?: string
          previous_names?: string[]
          products?: string[]
          rating?: number | null
          region?: string | null
          review_count?: number | null
          scan_scope?: string
          selected_location?: string | null
          trading_name?: string | null
          updated_at?: string
          user_id: string
          website_domain?: string | null
          website_url?: string | null
        }
        Update: {
          abbreviations?: string[]
          address?: string | null
          branch_names?: string[]
          business_status?: string | null
          category?: string | null
          city?: string | null
          client_id?: string | null
          confirmed_at?: string | null
          country?: string | null
          created_at?: string
          executives?: string[]
          google_maps_url?: string | null
          google_place_id?: string | null
          id?: string
          industry?: string | null
          languages?: string[]
          latitude?: number | null
          locked?: boolean
          logo_url?: string | null
          longitude?: number | null
          official_business_name?: string
          parent_company?: string | null
          phone?: string | null
          place_payload?: NonNullable<Json>
          place_source?: string
          previous_names?: string[]
          products?: string[]
          rating?: number | null
          region?: string | null
          review_count?: number | null
          scan_scope?: string
          selected_location?: string | null
          trading_name?: string | null
          updated_at?: string
          user_id?: string
          website_domain?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
      business_reputation_scans: {
        Row: {
          business_profile_id: string
          client_id: string | null
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          scan_scope: string
          stage: string | null
          started_at: string | null
          stats: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_profile_id: string
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          scan_scope?: string
          stage?: string | null
          started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          business_profile_id?: string
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          scan_scope?: string
          stage?: string | null
          started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_reputation_scans_business_profile_id_fkey"
            columns: ["business_profile_id"]
            isOneToOne: false
            referencedRelation: "business_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_scan_queries: {
        Row: {
          business_profile_id: string
          country: string | null
          created_at: string
          id: string
          language: string | null
          priority: number
          query: string
          query_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_profile_id: string
          country?: string | null
          created_at?: string
          id?: string
          language?: string | null
          priority?: number
          query: string
          query_type?: string
          user_id: string
        }
        Update: {
          business_profile_id?: string
          country?: string | null
          created_at?: string
          id?: string
          language?: string | null
          priority?: number
          query?: string
          query_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_scan_queries_business_profile_id_fkey"
            columns: ["business_profile_id"]
            isOneToOne: false
            referencedRelation: "business_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      business_social_accounts: {
        Row: {
          business_profile_id: string
          created_at: string
          id: string
          is_official: boolean
          platform: string
          profile_url: string | null
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          business_profile_id: string
          created_at?: string
          id?: string
          is_official?: boolean
          platform: string
          profile_url?: string | null
          user_id: string
          username?: string | null
        }
        Update: {
          business_profile_id?: string
          created_at?: string
          id?: string
          is_official?: boolean
          platform?: string
          profile_url?: string | null
          user_id?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_social_accounts_business_profile_id_fkey"
            columns: ["business_profile_id"]
            isOneToOne: false
            referencedRelation: "business_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      caption_imports: {
        Row: {
          created_at: string
          filename: string | null
          format: string
          id: string
          job_id: string | null
          language: string | null
          raw_text: string
          segment_count: number
          segments: NonNullable<Json>
          transcript_source: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filename?: string | null
          format: string
          id?: string
          job_id?: string | null
          language?: string | null
          raw_text: string
          segment_count?: number
          segments?: NonNullable<Json>
          transcript_source?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filename?: string | null
          format?: string
          id?: string
          job_id?: string | null
          language?: string | null
          raw_text?: string
          segment_count?: number
          segments?: NonNullable<Json>
          transcript_source?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caption_imports_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      case_findings: {
        Row: {
          case_id: string
          copyright_match_id: string | null
          created_at: string
          evidence: NonNullable<Json>
          finding_kind: string
          id: string
          note: string | null
          scan_hit_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          copyright_match_id?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          finding_kind?: string
          id?: string
          note?: string | null
          scan_hit_id?: string | null
          user_id: string
        }
        Update: {
          case_id?: string
          copyright_match_id?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          finding_kind?: string
          id?: string
          note?: string | null
          scan_hit_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_findings_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "case_findings_copyright_match_id_fkey"
            columns: ["copyright_match_id"]
            isOneToOne: false
            referencedRelation: "copyright_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "case_findings_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      cases: {
        Row: {
          assignee: string | null
          closed_at: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          notes: string | null
          opened_at: string
          priority: string
          status: string
          subject: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignee?: string | null
          closed_at?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          opened_at?: string
          priority?: string
          status?: string
          subject: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assignee?: string | null
          closed_at?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          opened_at?: string
          priority?: string
          status?: string
          subject?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      celebrity_campaign_assets: {
        Row: {
          asset_kind: string
          campaign_id: string
          created_at: string
          id: string
          source_url: string | null
          storage_path: string | null
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_kind?: string
          campaign_id: string
          created_at?: string
          id?: string
          source_url?: string | null
          storage_path?: string | null
          title?: string | null
          user_id: string
        }
        Update: {
          asset_kind?: string
          campaign_id?: string
          created_at?: string
          id?: string
          source_url?: string | null
          storage_path?: string | null
          title?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "celebrity_campaign_assets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "celebrity_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      celebrity_campaigns: {
        Row: {
          approved_accounts: string[]
          approved_media_urls: string[]
          archived_at: string | null
          campaign_type: string
          created_at: string
          ends_at: string | null
          hashtags: string[]
          id: string
          monitoring_started_at: string | null
          name: string
          notes: string | null
          official_urls: string[]
          starts_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_accounts?: string[]
          approved_media_urls?: string[]
          archived_at?: string | null
          campaign_type?: string
          created_at?: string
          ends_at?: string | null
          hashtags?: string[]
          id?: string
          monitoring_started_at?: string | null
          name: string
          notes?: string | null
          official_urls?: string[]
          starts_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_accounts?: string[]
          approved_media_urls?: string[]
          archived_at?: string | null
          campaign_type?: string
          created_at?: string
          ends_at?: string | null
          hashtags?: string[]
          id?: string
          monitoring_started_at?: string | null
          name?: string
          notes?: string | null
          official_urls?: string[]
          starts_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      celebrity_finding_links: {
        Row: {
          association: string
          campaign_id: string | null
          created_at: string
          finding_id: string
          finding_kind: string
          id: string
          notes: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          association?: string
          campaign_id?: string | null
          created_at?: string
          finding_id: string
          finding_kind: string
          id?: string
          notes?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          association?: string
          campaign_id?: string | null
          created_at?: string
          finding_id?: string
          finding_kind?: string
          id?: string
          notes?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "celebrity_finding_links_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "celebrity_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_watch_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          payload: NonNullable<Json>
          user_id: string
          video_id: string | null
          watch_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          user_id: string
          video_id?: string | null
          watch_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          user_id?: string
          video_id?: string | null
          watch_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "channel_watch_events_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "channel_watch_videos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_watch_events_watch_id_fkey"
            columns: ["watch_id"]
            isOneToOne: false
            referencedRelation: "channel_watches"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_watch_evidence: {
        Row: {
          created_at: string
          evidence_vault_item_id: string | null
          id: string
          kind: string
          metadata: NonNullable<Json>
          s3_bucket: string | null
          s3_key: string | null
          user_id: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_vault_item_id?: string | null
          id?: string
          kind: string
          metadata?: NonNullable<Json>
          s3_bucket?: string | null
          s3_key?: string | null
          user_id: string
          video_id: string
        }
        Update: {
          created_at?: string
          evidence_vault_item_id?: string | null
          id?: string
          kind?: string
          metadata?: NonNullable<Json>
          s3_bucket?: string | null
          s3_key?: string | null
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "channel_watch_evidence_evidence_vault_item_id_fkey"
            columns: ["evidence_vault_item_id"]
            isOneToOne: false
            referencedRelation: "evidence_vault_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_watch_evidence_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "channel_watch_videos"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_watch_videos: {
        Row: {
          analysis_error: string | null
          analysis_status: Database["public"]["Enums"]["channel_watch_analysis_status"]
          classification:
            | Database["public"]["Enums"]["channel_watch_classification"]
            | null
          comment_count: number | null
          created_at: string
          deepfake_indicators: NonNullable<Json>
          description: string | null
          detected_at: string
          duration_seconds: number | null
          id: string
          is_baseline: boolean
          like_count: number | null
          mention_match: NonNullable<Json>
          protected_asset_similarity: NonNullable<Json>
          published_at: string | null
          reupload_of_video_id: string | null
          review_note: string | null
          review_status: Database["public"]["Enums"]["channel_watch_review_status"]
          risk_score: number | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          url: string | null
          user_id: string
          video_id: string
          view_count: number | null
          virality_score: number | null
          watch_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_error?: string | null
          analysis_status?: Database["public"]["Enums"]["channel_watch_analysis_status"]
          classification?:
            | Database["public"]["Enums"]["channel_watch_classification"]
            | null
          comment_count?: number | null
          created_at?: string
          deepfake_indicators?: NonNullable<Json>
          description?: string | null
          detected_at?: string
          duration_seconds?: number | null
          id?: string
          is_baseline?: boolean
          like_count?: number | null
          mention_match?: NonNullable<Json>
          protected_asset_similarity?: NonNullable<Json>
          published_at?: string | null
          reupload_of_video_id?: string | null
          review_note?: string | null
          review_status?: Database["public"]["Enums"]["channel_watch_review_status"]
          risk_score?: number | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url?: string | null
          user_id: string
          video_id: string
          view_count?: number | null
          virality_score?: number | null
          watch_id: string
        }
        Update: {
          analysis_error?: string | null
          analysis_status?: Database["public"]["Enums"]["channel_watch_analysis_status"]
          classification?:
            | Database["public"]["Enums"]["channel_watch_classification"]
            | null
          comment_count?: number | null
          created_at?: string
          deepfake_indicators?: NonNullable<Json>
          description?: string | null
          detected_at?: string
          duration_seconds?: number | null
          id?: string
          is_baseline?: boolean
          like_count?: number | null
          mention_match?: NonNullable<Json>
          protected_asset_similarity?: NonNullable<Json>
          published_at?: string | null
          reupload_of_video_id?: string | null
          review_note?: string | null
          review_status?: Database["public"]["Enums"]["channel_watch_review_status"]
          risk_score?: number | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url?: string | null
          user_id?: string
          video_id?: string
          view_count?: number | null
          virality_score?: number | null
          watch_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "channel_watch_videos_watch_id_fkey"
            columns: ["watch_id"]
            isOneToOne: false
            referencedRelation: "channel_watches"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_watches: {
        Row: {
          avatar_url: string | null
          channel_id: string
          channel_title: string | null
          channel_url: string | null
          created_at: string
          description: string | null
          firecrawl_monitor_id: string | null
          handle: string | null
          id: string
          last_checked_at: string | null
          last_error: string | null
          last_video_published_at: string | null
          next_check_at: string | null
          notes: string | null
          priority: Database["public"]["Enums"]["channel_watch_priority"]
          reason: string | null
          status: Database["public"]["Enums"]["channel_watch_status"]
          subscriber_count: number | null
          updated_at: string
          uploads_playlist_id: string | null
          user_id: string
          video_count: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          channel_id: string
          channel_title?: string | null
          channel_url?: string | null
          created_at?: string
          description?: string | null
          firecrawl_monitor_id?: string | null
          handle?: string | null
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          last_video_published_at?: string | null
          next_check_at?: string | null
          notes?: string | null
          priority?: Database["public"]["Enums"]["channel_watch_priority"]
          reason?: string | null
          status?: Database["public"]["Enums"]["channel_watch_status"]
          subscriber_count?: number | null
          updated_at?: string
          uploads_playlist_id?: string | null
          user_id: string
          video_count?: number | null
        }
        Update: {
          avatar_url?: string | null
          channel_id?: string
          channel_title?: string | null
          channel_url?: string | null
          created_at?: string
          description?: string | null
          firecrawl_monitor_id?: string | null
          handle?: string | null
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          last_video_published_at?: string | null
          next_check_at?: string | null
          notes?: string | null
          priority?: Database["public"]["Enums"]["channel_watch_priority"]
          reason?: string | null
          status?: Database["public"]["Enums"]["channel_watch_status"]
          subscriber_count?: number | null
          updated_at?: string
          uploads_playlist_id?: string | null
          user_id?: string
          video_count?: number | null
        }
        Relationships: []
      }
      client_authorizations: {
        Row: {
          auth_number: string
          created_at: string
          effective_date: string | null
          enforcement_enabled: boolean
          expiry_date: string | null
          id: string
          snapshot: Json | null
          status: Database["public"]["Enums"]["authorization_status"]
          territory: string | null
          updated_at: string
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          auth_number: string
          created_at?: string
          effective_date?: string | null
          enforcement_enabled?: boolean
          expiry_date?: string | null
          id?: string
          snapshot?: Json | null
          status?: Database["public"]["Enums"]["authorization_status"]
          territory?: string | null
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          auth_number?: string
          created_at?: string
          effective_date?: string | null
          enforcement_enabled?: boolean
          expiry_date?: string | null
          id?: string
          snapshot?: Json | null
          status?: Database["public"]["Enums"]["authorization_status"]
          territory?: string | null
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: []
      }
      client_enforcement_settings: {
        Row: {
          automatic_enforcement_enabled: boolean
          created_at: string
          enforcement_basis_policies: NonNullable<Json>
          production_enforcement_approved: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          automatic_enforcement_enabled?: boolean
          created_at?: string
          enforcement_basis_policies?: NonNullable<Json>
          production_enforcement_approved?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          automatic_enforcement_enabled?: boolean
          created_at?: string
          enforcement_basis_policies?: NonNullable<Json>
          production_enforcement_approved?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      client_profiles: {
        Row: {
          account_type: Database["public"]["Enums"]["account_type_enum"] | null
          address: string | null
          authorization_level:
            | Database["public"]["Enums"]["authorization_level_enum"]
            | null
          authorization_status: Database["public"]["Enums"]["authorization_status_enum"]
          business_reg_number: string | null
          client_id: string | null
          client_type: Database["public"]["Enums"]["client_type_enum"] | null
          company_authority_status: string
          company_brand_name: string | null
          company_email: string | null
          company_email_verified_at: string | null
          company_name: string | null
          contact_person: string | null
          country: string | null
          created_at: string
          display_name: string | null
          email: string | null
          email_verified_at: string | null
          full_name: string | null
          gov_id_ref: string | null
          legal_name: string | null
          official_socials: NonNullable<Json>
          onboarding_account_type: string | null
          onboarding_completed: boolean
          onboarding_step: number
          onboarding_version: string
          phone: string | null
          phone_verified_at: string | null
          referred_by: string | null
          role_title: string | null
          sidebar_collapsed: boolean
          social_profiles: NonNullable<Json>
          updated_at: string
          user_id: string
          verification_badge: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          account_type?: Database["public"]["Enums"]["account_type_enum"] | null
          address?: string | null
          authorization_level?:
            | Database["public"]["Enums"]["authorization_level_enum"]
            | null
          authorization_status?: Database["public"]["Enums"]["authorization_status_enum"]
          business_reg_number?: string | null
          client_id?: string | null
          client_type?: Database["public"]["Enums"]["client_type_enum"] | null
          company_authority_status?: string
          company_brand_name?: string | null
          company_email?: string | null
          company_email_verified_at?: string | null
          company_name?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          email_verified_at?: string | null
          full_name?: string | null
          gov_id_ref?: string | null
          legal_name?: string | null
          official_socials?: NonNullable<Json>
          onboarding_account_type?: string | null
          onboarding_completed?: boolean
          onboarding_step?: number
          onboarding_version?: string
          phone?: string | null
          phone_verified_at?: string | null
          referred_by?: string | null
          role_title?: string | null
          sidebar_collapsed?: boolean
          social_profiles?: NonNullable<Json>
          updated_at?: string
          user_id: string
          verification_badge?: string | null
          website?: string | null
        }
        Update: {
          account_type?: Database["public"]["Enums"]["account_type_enum"] | null
          address?: string | null
          authorization_level?:
            | Database["public"]["Enums"]["authorization_level_enum"]
            | null
          authorization_status?: Database["public"]["Enums"]["authorization_status_enum"]
          business_reg_number?: string | null
          client_id?: string | null
          client_type?: Database["public"]["Enums"]["client_type_enum"] | null
          company_authority_status?: string
          company_brand_name?: string | null
          company_email?: string | null
          company_email_verified_at?: string | null
          company_name?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          email_verified_at?: string | null
          full_name?: string | null
          gov_id_ref?: string | null
          legal_name?: string | null
          official_socials?: NonNullable<Json>
          onboarding_account_type?: string | null
          onboarding_completed?: boolean
          onboarding_step?: number
          onboarding_version?: string
          phone?: string | null
          phone_verified_at?: string | null
          referred_by?: string | null
          role_title?: string | null
          sidebar_collapsed?: boolean
          social_profiles?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          verification_badge?: string | null
          website?: string | null
        }
        Relationships: []
      }
      client_prospect_findings: {
        Row: {
          canonical_url: string | null
          category: string
          client_user_id: string
          confidence: number | null
          created_at: string
          detection_reason: string
          discovery_method: string | null
          enforcement_eligible: boolean
          evidence_refs: NonNullable<Json>
          finding_state: string
          id: string
          identity_confidence: number | null
          package_id: string
          platform: string | null
          prospect_finding_id: string
          prospect_scan_id: string
          review_status: string
          severity: string | null
          source_url: string
          stage_key: string
          title: string | null
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          category: string
          client_user_id: string
          confidence?: number | null
          created_at?: string
          detection_reason: string
          discovery_method?: string | null
          enforcement_eligible?: boolean
          evidence_refs?: NonNullable<Json>
          finding_state: string
          id?: string
          identity_confidence?: number | null
          package_id: string
          platform?: string | null
          prospect_finding_id: string
          prospect_scan_id: string
          review_status?: string
          severity?: string | null
          source_url: string
          stage_key: string
          title?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          canonical_url?: string | null
          category?: string
          client_user_id?: string
          confidence?: number | null
          created_at?: string
          detection_reason?: string
          discovery_method?: string | null
          enforcement_eligible?: boolean
          evidence_refs?: NonNullable<Json>
          finding_state?: string
          id?: string
          identity_confidence?: number | null
          package_id?: string
          platform?: string | null
          prospect_finding_id?: string
          prospect_scan_id?: string
          review_status?: string
          severity?: string | null
          source_url?: string
          stage_key?: string
          title?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_prospect_findings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "prospect_enrollment_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_prospect_findings_prospect_finding_id_fkey"
            columns: ["prospect_finding_id"]
            isOneToOne: false
            referencedRelation: "prospect_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_prospect_findings_prospect_scan_id_fkey"
            columns: ["prospect_scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      company_email_otps: {
        Row: {
          attempts: number
          code_hash: string
          consumed_at: string | null
          created_at: string
          delivery_status: string
          email: string
          expires_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          delivery_status?: string
          email: string
          expires_at: string
          id?: string
          user_id: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          delivery_status?: string
          email?: string
          expires_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      copyright_matches: {
        Row: {
          confidence: number
          confidence_band: string
          contact: NonNullable<Json>
          created_at: string
          detection_type: string
          evidence: NonNullable<Json>
          id: string
          ocr_text: string | null
          page_title: string | null
          platform: string | null
          reason: string | null
          review_status: string
          scan_id: string
          source_url: string
          thumbnail_url: string | null
          transformations: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number
          confidence_band?: string
          contact?: NonNullable<Json>
          created_at?: string
          detection_type?: string
          evidence?: NonNullable<Json>
          id?: string
          ocr_text?: string | null
          page_title?: string | null
          platform?: string | null
          reason?: string | null
          review_status?: string
          scan_id: string
          source_url: string
          thumbnail_url?: string | null
          transformations?: NonNullable<Json>
          user_id: string
        }
        Update: {
          confidence?: number
          confidence_band?: string
          contact?: NonNullable<Json>
          created_at?: string
          detection_type?: string
          evidence?: NonNullable<Json>
          id?: string
          ocr_text?: string | null
          page_title?: string | null
          platform?: string | null
          reason?: string | null
          review_status?: string
          scan_id?: string
          source_url?: string
          thumbnail_url?: string | null
          transformations?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "copyright_matches_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      copyright_release_protection: {
        Row: {
          created_at: string
          id: string
          last_scan_at: string | null
          last_scan_id: string | null
          monitoring_end_at: string | null
          monitoring_start_at: string | null
          next_scan_at: string | null
          paused: boolean
          readiness_level: string
          readiness_score: number
          reference_package: NonNullable<Json>
          scan_id: string | null
          settings: NonNullable<Json>
          stats: NonNullable<Json>
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_scan_at?: string | null
          last_scan_id?: string | null
          monitoring_end_at?: string | null
          monitoring_start_at?: string | null
          next_scan_at?: string | null
          paused?: boolean
          readiness_level?: string
          readiness_score?: number
          reference_package?: NonNullable<Json>
          scan_id?: string | null
          settings?: NonNullable<Json>
          stats?: NonNullable<Json>
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_scan_at?: string | null
          last_scan_id?: string | null
          monitoring_end_at?: string | null
          monitoring_start_at?: string | null
          next_scan_at?: string | null
          paused?: boolean
          readiness_level?: string
          readiness_score?: number
          reference_package?: NonNullable<Json>
          scan_id?: string | null
          settings?: NonNullable<Json>
          stats?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "copyright_release_protection_last_scan_id_fkey"
            columns: ["last_scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copyright_release_protection_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      copyright_scans: {
        Row: {
          created_at: string
          error: string | null
          frame_paths: NonNullable<Json>
          id: string
          protected_asset_id: string | null
          reference_kind: string
          sha256: string | null
          stats: NonNullable<Json>
          status: string
          storage_path: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          frame_paths?: NonNullable<Json>
          id?: string
          protected_asset_id?: string | null
          reference_kind?: string
          sha256?: string | null
          stats?: NonNullable<Json>
          status?: string
          storage_path?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          error?: string | null
          frame_paths?: NonNullable<Json>
          id?: string
          protected_asset_id?: string | null
          reference_kind?: string
          sha256?: string | null
          stats?: NonNullable<Json>
          status?: string
          storage_path?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "copyright_scans_protected_asset_id_fkey"
            columns: ["protected_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      copyright_youtube_videos: {
        Row: {
          ai_summary: string | null
          channel_id: string | null
          channel_title: string | null
          channel_url: string | null
          comment_count: number | null
          comment_samples: NonNullable<Json>
          content_category: string | null
          copyright_signals: NonNullable<Json>
          copyright_usage: string
          created_at: string
          description: string | null
          duration_seconds: number | null
          evidence: NonNullable<Json>
          evidence_timestamps: NonNullable<Json>
          id: string
          is_release_review: boolean
          key_statements: NonNullable<Json>
          like_count: number | null
          matched_query: string | null
          misleading_signals: NonNullable<Json>
          published_at: string | null
          reputation_impact: string
          reputation_impact_score: number
          review_status: string
          review_type: string | null
          risk_score: number
          same_day_release: boolean
          scan_id: string
          sentiment: string
          sentiment_score: number | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          user_id: string
          video_id: string
          video_url: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          channel_id?: string | null
          channel_title?: string | null
          channel_url?: string | null
          comment_count?: number | null
          comment_samples?: NonNullable<Json>
          content_category?: string | null
          copyright_signals?: NonNullable<Json>
          copyright_usage?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          evidence?: NonNullable<Json>
          evidence_timestamps?: NonNullable<Json>
          id?: string
          is_release_review?: boolean
          key_statements?: NonNullable<Json>
          like_count?: number | null
          matched_query?: string | null
          misleading_signals?: NonNullable<Json>
          published_at?: string | null
          reputation_impact?: string
          reputation_impact_score?: number
          review_status?: string
          review_type?: string | null
          risk_score?: number
          same_day_release?: boolean
          scan_id: string
          sentiment?: string
          sentiment_score?: number | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          user_id: string
          video_id: string
          video_url: string
          view_count?: number | null
        }
        Update: {
          ai_summary?: string | null
          channel_id?: string | null
          channel_title?: string | null
          channel_url?: string | null
          comment_count?: number | null
          comment_samples?: NonNullable<Json>
          content_category?: string | null
          copyright_signals?: NonNullable<Json>
          copyright_usage?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          evidence?: NonNullable<Json>
          evidence_timestamps?: NonNullable<Json>
          id?: string
          is_release_review?: boolean
          key_statements?: NonNullable<Json>
          like_count?: number | null
          matched_query?: string | null
          misleading_signals?: NonNullable<Json>
          published_at?: string | null
          reputation_impact?: string
          reputation_impact_score?: number
          review_status?: string
          review_type?: string | null
          risk_score?: number
          same_day_release?: boolean
          scan_id?: string
          sentiment?: string
          sentiment_score?: number | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          video_id?: string
          video_url?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "copyright_youtube_videos_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      deepfake_discoveries: {
        Row: {
          analysis_status: string
          canonical_url: string | null
          discovered_at: string
          id: string
          image_url: string | null
          media_type: string | null
          page_title: string | null
          page_url: string
          scan_id: string
          search_query: string
          snippet: string | null
          source: string
          source_host: string | null
          thumbnail_url: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_status?: string
          canonical_url?: string | null
          discovered_at?: string
          id?: string
          image_url?: string | null
          media_type?: string | null
          page_title?: string | null
          page_url: string
          scan_id: string
          search_query: string
          snippet?: string | null
          source?: string
          source_host?: string | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis_status?: string
          canonical_url?: string | null
          discovered_at?: string
          id?: string
          image_url?: string | null
          media_type?: string | null
          page_title?: string | null
          page_url?: string
          scan_id?: string
          search_query?: string
          snippet?: string | null
          source?: string
          source_host?: string | null
          thumbnail_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deepfake_discoveries_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "deepfake_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      deepfake_evidence: {
        Row: {
          canonical_url: string | null
          capture_error: string | null
          confidence: number | null
          content_category: string | null
          content_length: number | null
          content_type: string | null
          created_at: string
          direct_media_url: string | null
          discovered_at: string
          evidence_page_url: string | null
          evidence_status: string
          face_match: boolean
          face_similarity: number | null
          finding_url: string
          http_status: number | null
          id: string
          last_verified_at: string | null
          matched_face_id: string | null
          media_sha256: string | null
          media_type: string | null
          page_description: string | null
          page_title: string | null
          risk_level: string | null
          scan_id: string
          source_host: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          capture_error?: string | null
          confidence?: number | null
          content_category?: string | null
          content_length?: number | null
          content_type?: string | null
          created_at?: string
          direct_media_url?: string | null
          discovered_at?: string
          evidence_page_url?: string | null
          evidence_status?: string
          face_match?: boolean
          face_similarity?: number | null
          finding_url: string
          http_status?: number | null
          id?: string
          last_verified_at?: string | null
          matched_face_id?: string | null
          media_sha256?: string | null
          media_type?: string | null
          page_description?: string | null
          page_title?: string | null
          risk_level?: string | null
          scan_id: string
          source_host?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          canonical_url?: string | null
          capture_error?: string | null
          confidence?: number | null
          content_category?: string | null
          content_length?: number | null
          content_type?: string | null
          created_at?: string
          direct_media_url?: string | null
          discovered_at?: string
          evidence_page_url?: string | null
          evidence_status?: string
          face_match?: boolean
          face_similarity?: number | null
          finding_url?: string
          http_status?: number | null
          id?: string
          last_verified_at?: string | null
          matched_face_id?: string | null
          media_sha256?: string | null
          media_type?: string | null
          page_description?: string | null
          page_title?: string | null
          risk_level?: string | null
          scan_id?: string
          source_host?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deepfake_evidence_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "deepfake_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      deepfake_findings: {
        Row: {
          ai_reasoning: string | null
          canonical_url: string | null
          classification_explanation: string | null
          confidence: number
          content_category: string | null
          crawled_at: string | null
          created_at: string
          discovered_url: string | null
          face_referenced: boolean
          face_similarity: number | null
          final_url: string | null
          finding_classification: string | null
          http_status: number | null
          id: string
          identity_confidence: number | null
          is_synthetic: boolean
          matched_evidence: string[]
          matched_face_id: string | null
          page_title: string | null
          page_type: string | null
          query: string | null
          redirect_chain: string[]
          review_status: string
          risk_level: string
          scan_id: string
          snippet: string | null
          source_host: string | null
          synthetic_media_confidence: number | null
          takedown_recommended: boolean
          target_face_match: boolean | null
          url: string
          url_rejection_reason: string | null
          url_verification_status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_reasoning?: string | null
          canonical_url?: string | null
          classification_explanation?: string | null
          confidence?: number
          content_category?: string | null
          crawled_at?: string | null
          created_at?: string
          discovered_url?: string | null
          face_referenced?: boolean
          face_similarity?: number | null
          final_url?: string | null
          finding_classification?: string | null
          http_status?: number | null
          id?: string
          identity_confidence?: number | null
          is_synthetic?: boolean
          matched_evidence?: string[]
          matched_face_id?: string | null
          page_title?: string | null
          page_type?: string | null
          query?: string | null
          redirect_chain?: string[]
          review_status?: string
          risk_level?: string
          scan_id: string
          snippet?: string | null
          source_host?: string | null
          synthetic_media_confidence?: number | null
          takedown_recommended?: boolean
          target_face_match?: boolean | null
          url: string
          url_rejection_reason?: string | null
          url_verification_status?: string | null
          user_id: string
        }
        Update: {
          ai_reasoning?: string | null
          canonical_url?: string | null
          classification_explanation?: string | null
          confidence?: number
          content_category?: string | null
          crawled_at?: string | null
          created_at?: string
          discovered_url?: string | null
          face_referenced?: boolean
          face_similarity?: number | null
          final_url?: string | null
          finding_classification?: string | null
          http_status?: number | null
          id?: string
          identity_confidence?: number | null
          is_synthetic?: boolean
          matched_evidence?: string[]
          matched_face_id?: string | null
          page_title?: string | null
          page_type?: string | null
          query?: string | null
          redirect_chain?: string[]
          review_status?: string
          risk_level?: string
          scan_id?: string
          snippet?: string | null
          source_host?: string | null
          synthetic_media_confidence?: number | null
          takedown_recommended?: boolean
          target_face_match?: boolean | null
          url?: string
          url_rejection_reason?: string | null
          url_verification_status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deepfake_findings_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "deepfake_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      deepfake_google_images_jobs: {
        Row: {
          attempts: number
          completed_at: string | null
          created_at: string
          diagnostics: NonNullable<Json>
          id: string
          identity_id: string | null
          lease_expiry: string | null
          lease_owner: string | null
          metrics: NonNullable<Json>
          priority: number
          query: string
          scan_id: string
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          diagnostics?: NonNullable<Json>
          id?: string
          identity_id?: string | null
          lease_expiry?: string | null
          lease_owner?: string | null
          metrics?: NonNullable<Json>
          priority?: number
          query: string
          scan_id: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          diagnostics?: NonNullable<Json>
          id?: string
          identity_id?: string | null
          lease_expiry?: string | null
          lease_owner?: string | null
          metrics?: NonNullable<Json>
          priority?: number
          query?: string
          scan_id?: string
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      deepfake_manual_leads: {
        Row: {
          capture_timestamp: string | null
          classification: string | null
          client_visible: boolean
          created_at: string
          discovery_path: string[]
          duplicate_of_lead_id: string | null
          error_reason: string | null
          extracted_images: string[]
          face_similarity_score: number | null
          google_result_screenshot_path: string | null
          id: string
          identity_confidence_score: number | null
          initial_dedupe_key: string | null
          media_sha256: string | null
          metadata: NonNullable<Json>
          original_image_url: string | null
          page_title: string | null
          perceptual_hash: string | null
          processing_status: string
          profile_id: string | null
          related_links: string[]
          requires_human_review: boolean
          resolved_dedupe_key: string | null
          reviewer_image_url: string | null
          reviewer_notes: string | null
          reviewer_source_page_url: string | null
          scan_id: string | null
          selected_result_fragment: string | null
          source_domain: string | null
          source_page_screenshot_path: string | null
          source_page_url: string | null
          source_type: string | null
          state: string | null
          submitted_by: string | null
          submitted_url: string
          submitted_url_kind: string
          surrounding_text: string | null
          target_name: string
          updated_at: string
          user_id: string
          verification_status: string | null
        }
        ComputedFields: never
        Insert: {
          capture_timestamp?: string | null
          classification?: string | null
          client_visible?: boolean
          created_at?: string
          discovery_path?: string[]
          duplicate_of_lead_id?: string | null
          error_reason?: string | null
          extracted_images?: string[]
          face_similarity_score?: number | null
          google_result_screenshot_path?: string | null
          id?: string
          identity_confidence_score?: number | null
          initial_dedupe_key?: string | null
          media_sha256?: string | null
          metadata?: NonNullable<Json>
          original_image_url?: string | null
          page_title?: string | null
          perceptual_hash?: string | null
          processing_status?: string
          profile_id?: string | null
          related_links?: string[]
          requires_human_review?: boolean
          resolved_dedupe_key?: string | null
          reviewer_image_url?: string | null
          reviewer_notes?: string | null
          reviewer_source_page_url?: string | null
          scan_id?: string | null
          selected_result_fragment?: string | null
          source_domain?: string | null
          source_page_screenshot_path?: string | null
          source_page_url?: string | null
          source_type?: string | null
          state?: string | null
          submitted_by?: string | null
          submitted_url: string
          submitted_url_kind?: string
          surrounding_text?: string | null
          target_name: string
          updated_at?: string
          user_id: string
          verification_status?: string | null
        }
        Update: {
          capture_timestamp?: string | null
          classification?: string | null
          client_visible?: boolean
          created_at?: string
          discovery_path?: string[]
          duplicate_of_lead_id?: string | null
          error_reason?: string | null
          extracted_images?: string[]
          face_similarity_score?: number | null
          google_result_screenshot_path?: string | null
          id?: string
          identity_confidence_score?: number | null
          initial_dedupe_key?: string | null
          media_sha256?: string | null
          metadata?: NonNullable<Json>
          original_image_url?: string | null
          page_title?: string | null
          perceptual_hash?: string | null
          processing_status?: string
          profile_id?: string | null
          related_links?: string[]
          requires_human_review?: boolean
          resolved_dedupe_key?: string | null
          reviewer_image_url?: string | null
          reviewer_notes?: string | null
          reviewer_source_page_url?: string | null
          scan_id?: string | null
          selected_result_fragment?: string | null
          source_domain?: string | null
          source_page_screenshot_path?: string | null
          source_page_url?: string | null
          source_type?: string | null
          state?: string | null
          submitted_by?: string | null
          submitted_url?: string
          submitted_url_kind?: string
          surrounding_text?: string | null
          target_name?: string
          updated_at?: string
          user_id?: string
          verification_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deepfake_manual_leads_duplicate_of_lead_id_fkey"
            columns: ["duplicate_of_lead_id"]
            isOneToOne: false
            referencedRelation: "deepfake_manual_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deepfake_manual_leads_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "deepfake_target_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deepfake_manual_leads_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "deepfake_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      deepfake_reference_faces: {
        Row: {
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          derived_from_reference_id: string | null
          external_image_id: string | null
          face_confidence: number | null
          id: string
          phash: string | null
          profile_id: string
          reference_tier: string
          rekognition_face_id: string | null
          revoked_at: string | null
          revoked_by: string | null
          revoked_cascade_root_id: string | null
          revoked_reason: string | null
          source_asset_id: string | null
          source_tile_id: string | null
          source_type: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          derived_from_reference_id?: string | null
          external_image_id?: string | null
          face_confidence?: number | null
          id?: string
          phash?: string | null
          profile_id: string
          reference_tier?: string
          rekognition_face_id?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_cascade_root_id?: string | null
          revoked_reason?: string | null
          source_asset_id?: string | null
          source_tile_id?: string | null
          source_type?: string
          storage_path: string
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          derived_from_reference_id?: string | null
          external_image_id?: string | null
          face_confidence?: number | null
          id?: string
          phash?: string | null
          profile_id?: string
          reference_tier?: string
          rekognition_face_id?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_cascade_root_id?: string | null
          revoked_reason?: string | null
          source_asset_id?: string | null
          source_tile_id?: string | null
          source_type?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "deepfake_reference_faces_derived_from_reference_id_fkey"
            columns: ["derived_from_reference_id"]
            isOneToOne: false
            referencedRelation: "deepfake_reference_faces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deepfake_reference_faces_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "deepfake_target_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deepfake_reference_faces_revoked_cascade_root_id_fkey"
            columns: ["revoked_cascade_root_id"]
            isOneToOne: false
            referencedRelation: "deepfake_reference_faces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deepfake_reference_faces_source_asset_id_fkey"
            columns: ["source_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deepfake_reference_faces_source_tile_id_fkey"
            columns: ["source_tile_id"]
            isOneToOne: false
            referencedRelation: "protected_asset_grid_tiles"
            referencedColumns: ["id"]
          },
        ]
      }
      deepfake_scans: {
        Row: {
          aliases: string[]
          created_at: string
          critical_count: number
          discovery_metrics: NonNullable<Json>
          error_message: string | null
          finished_at: string | null
          handles: string[]
          heartbeat_at: string | null
          high_count: number
          id: string
          lease_expires_at: string | null
          low_count: number
          medium_count: number
          profile_id: string | null
          scan_checkpoint: Json | null
          scan_run_token: string | null
          started_at: string
          status: string
          target_name: string
          total_queries: number
          total_results: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          created_at?: string
          critical_count?: number
          discovery_metrics?: NonNullable<Json>
          error_message?: string | null
          finished_at?: string | null
          handles?: string[]
          heartbeat_at?: string | null
          high_count?: number
          id?: string
          lease_expires_at?: string | null
          low_count?: number
          medium_count?: number
          profile_id?: string | null
          scan_checkpoint?: Json | null
          scan_run_token?: string | null
          started_at?: string
          status?: string
          target_name: string
          total_queries?: number
          total_results?: number
          user_id: string
        }
        Update: {
          aliases?: string[]
          created_at?: string
          critical_count?: number
          discovery_metrics?: NonNullable<Json>
          error_message?: string | null
          finished_at?: string | null
          handles?: string[]
          heartbeat_at?: string | null
          high_count?: number
          id?: string
          lease_expires_at?: string | null
          low_count?: number
          medium_count?: number
          profile_id?: string | null
          scan_checkpoint?: Json | null
          scan_run_token?: string | null
          started_at?: string
          status?: string
          target_name?: string
          total_queries?: number
          total_results?: number
          user_id?: string
        }
        Relationships: []
      }
      deepfake_target_profiles: {
        Row: {
          authorization_status: string
          created_at: string
          id: string
          rekognition_collection_id: string | null
          target_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          authorization_status?: string
          created_at?: string
          id?: string
          rekognition_collection_id?: string | null
          target_name: string
          user_id: string
        }
        Update: {
          authorization_status?: string
          created_at?: string
          id?: string
          rekognition_collection_id?: string | null
          target_name?: string
          user_id?: string
        }
        Relationships: []
      }
      deepfake_worker_events: {
        Row: {
          created_at: string
          error_category: string | null
          error_message: string | null
          event_name: string
          id: string
          metadata: NonNullable<Json>
          request_id: string | null
          scan_id: string
          worker_execution_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_category?: string | null
          error_message?: string | null
          event_name: string
          id?: string
          metadata?: NonNullable<Json>
          request_id?: string | null
          scan_id: string
          worker_execution_id: string
        }
        Update: {
          created_at?: string
          error_category?: string | null
          error_message?: string | null
          event_name?: string
          id?: string
          metadata?: NonNullable<Json>
          request_id?: string | null
          scan_id?: string
          worker_execution_id?: string
        }
        Relationships: []
      }
      digital_assets: {
        Row: {
          channel_id: string | null
          channel_url: string | null
          created_at: string
          handle: string | null
          id: string
          kind: string
          metadata: NonNullable<Json>
          name: string | null
          updated_at: string
          user_id: string
          verification_method: string | null
          verification_status: Database["public"]["Enums"]["asset_verification_status"]
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          channel_id?: string | null
          channel_url?: string | null
          created_at?: string
          handle?: string | null
          id?: string
          kind: string
          metadata?: NonNullable<Json>
          name?: string | null
          updated_at?: string
          user_id: string
          verification_method?: string | null
          verification_status?: Database["public"]["Enums"]["asset_verification_status"]
          verified_at?: string | null
        }
        Update: {
          channel_id?: string | null
          channel_url?: string | null
          created_at?: string
          handle?: string | null
          id?: string
          kind?: string
          metadata?: NonNullable<Json>
          name?: string | null
          updated_at?: string
          user_id?: string
          verification_method?: string | null
          verification_status?: Database["public"]["Enums"]["asset_verification_status"]
          verified_at?: string | null
        }
        Relationships: []
      }
      discovered_accounts: {
        Row: {
          bio: string | null
          confidence: number
          created_at: string
          cross_links: NonNullable<Json>
          decided_at: string | null
          discovery_source: Database["public"]["Enums"]["discovery_source"]
          display_name: string | null
          follower_count: number | null
          handle: string | null
          id: string
          match_reasons: string[]
          match_signals: NonNullable<Json>
          platform: Database["public"]["Enums"]["discovered_platform"]
          platform_verified: boolean
          profile_image_url: string | null
          profile_url: string
          status: Database["public"]["Enums"]["discovered_account_status"]
          subject_id: string
          updated_at: string
          user_decision:
            | Database["public"]["Enums"]["discovered_user_decision"]
            | null
          user_id: string
          website_links: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          confidence?: number
          created_at?: string
          cross_links?: NonNullable<Json>
          decided_at?: string | null
          discovery_source?: Database["public"]["Enums"]["discovery_source"]
          display_name?: string | null
          follower_count?: number | null
          handle?: string | null
          id?: string
          match_reasons?: string[]
          match_signals?: NonNullable<Json>
          platform: Database["public"]["Enums"]["discovered_platform"]
          platform_verified?: boolean
          profile_image_url?: string | null
          profile_url: string
          status?: Database["public"]["Enums"]["discovered_account_status"]
          subject_id: string
          updated_at?: string
          user_decision?:
            | Database["public"]["Enums"]["discovered_user_decision"]
            | null
          user_id: string
          website_links?: NonNullable<Json>
        }
        Update: {
          bio?: string | null
          confidence?: number
          created_at?: string
          cross_links?: NonNullable<Json>
          decided_at?: string | null
          discovery_source?: Database["public"]["Enums"]["discovery_source"]
          display_name?: string | null
          follower_count?: number | null
          handle?: string | null
          id?: string
          match_reasons?: string[]
          match_signals?: NonNullable<Json>
          platform?: Database["public"]["Enums"]["discovered_platform"]
          platform_verified?: boolean
          profile_image_url?: string | null
          profile_url?: string
          status?: Database["public"]["Enums"]["discovered_account_status"]
          subject_id?: string
          updated_at?: string
          user_decision?:
            | Database["public"]["Enums"]["discovered_user_decision"]
            | null
          user_id?: string
          website_links?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "discovered_accounts_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "discovery_subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_candidates: {
        Row: {
          algorithm: string | null
          canonical_page_url: string
          copyright_match_id: string | null
          crawl_failure_reason: string | null
          crawl_status: string
          created_at: string
          distance: number | null
          evidence: NonNullable<Json>
          first_seen_at: string
          hashes: NonNullable<Json>
          host: string | null
          id: string
          job_id: string | null
          last_seen_at: string
          match_reason: string | null
          match_type: string | null
          media_url: string | null
          page_title: string | null
          page_url: string
          platform: string | null
          protected_asset_id: string
          provider: string
          screenshot_url: string | null
          signals: NonNullable<Json>
          similarity: number | null
          updated_at: string
          user_id: string
          verification_status: string
        }
        ComputedFields: never
        Insert: {
          algorithm?: string | null
          canonical_page_url: string
          copyright_match_id?: string | null
          crawl_failure_reason?: string | null
          crawl_status?: string
          created_at?: string
          distance?: number | null
          evidence?: NonNullable<Json>
          first_seen_at?: string
          hashes?: NonNullable<Json>
          host?: string | null
          id?: string
          job_id?: string | null
          last_seen_at?: string
          match_reason?: string | null
          match_type?: string | null
          media_url?: string | null
          page_title?: string | null
          page_url: string
          platform?: string | null
          protected_asset_id: string
          provider?: string
          screenshot_url?: string | null
          signals?: NonNullable<Json>
          similarity?: number | null
          updated_at?: string
          user_id: string
          verification_status?: string
        }
        Update: {
          algorithm?: string | null
          canonical_page_url?: string
          copyright_match_id?: string | null
          crawl_failure_reason?: string | null
          crawl_status?: string
          created_at?: string
          distance?: number | null
          evidence?: NonNullable<Json>
          first_seen_at?: string
          hashes?: NonNullable<Json>
          host?: string | null
          id?: string
          job_id?: string | null
          last_seen_at?: string
          match_reason?: string | null
          match_type?: string | null
          media_url?: string | null
          page_title?: string | null
          page_url?: string
          platform?: string | null
          protected_asset_id?: string
          provider?: string
          screenshot_url?: string | null
          signals?: NonNullable<Json>
          similarity?: number | null
          updated_at?: string
          user_id?: string
          verification_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "discovery_candidates_copyright_match_id_fkey"
            columns: ["copyright_match_id"]
            isOneToOne: false
            referencedRelation: "copyright_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discovery_candidates_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "asset_discovery_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discovery_candidates_protected_asset_id_fkey"
            columns: ["protected_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_subjects: {
        Row: {
          country: string | null
          created_at: string
          id: string
          normalized_name: string | null
          notes: string | null
          org: string | null
          query: string
          subject_kind: Database["public"]["Enums"]["discovery_subject_kind"]
          updated_at: string
          user_id: string
          website_domain: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          id?: string
          normalized_name?: string | null
          notes?: string | null
          org?: string | null
          query: string
          subject_kind: Database["public"]["Enums"]["discovery_subject_kind"]
          updated_at?: string
          user_id: string
          website_domain?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string
          id?: string
          normalized_name?: string | null
          notes?: string | null
          org?: string | null
          query?: string
          subject_kind?: Database["public"]["Enums"]["discovery_subject_kind"]
          updated_at?: string
          user_id?: string
          website_domain?: string | null
        }
        Relationships: []
      }
      distribution_incidents: {
        Row: {
          confidence: number
          created_at: string
          detected_at: string
          evidence: NonNullable<Json>
          id: string
          incident_type: string
          scan_id: string | null
          severity: string
          source_id: string
          summary: string | null
          updated_at: string
          url: string | null
          user_id: string
          work_title: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number
          created_at?: string
          detected_at?: string
          evidence?: NonNullable<Json>
          id?: string
          incident_type?: string
          scan_id?: string | null
          severity?: string
          source_id: string
          summary?: string | null
          updated_at?: string
          url?: string | null
          user_id: string
          work_title?: string | null
        }
        Update: {
          confidence?: number
          created_at?: string
          detected_at?: string
          evidence?: NonNullable<Json>
          id?: string
          incident_type?: string
          scan_id?: string | null
          severity?: string
          source_id?: string
          summary?: string | null
          updated_at?: string
          url?: string | null
          user_id?: string
          work_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "distribution_incidents_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distribution_incidents_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "distribution_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      distribution_monitor_runs: {
        Row: {
          changes: NonNullable<Json>
          confidence: number | null
          created_at: string
          finished_at: string | null
          id: string
          incidents_created: number
          notes: string | null
          reachable: boolean | null
          risk_level: string | null
          run_type: string
          source_id: string
          started_at: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          changes?: NonNullable<Json>
          confidence?: number | null
          created_at?: string
          finished_at?: string | null
          id?: string
          incidents_created?: number
          notes?: string | null
          reachable?: boolean | null
          risk_level?: string | null
          run_type?: string
          source_id: string
          started_at?: string
          status?: string
          user_id: string
        }
        Update: {
          changes?: NonNullable<Json>
          confidence?: number | null
          created_at?: string
          finished_at?: string | null
          id?: string
          incidents_created?: number
          notes?: string | null
          reachable?: boolean | null
          risk_level?: string | null
          run_type?: string
          source_id?: string
          started_at?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "distribution_monitor_runs_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "distribution_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      distribution_sources: {
        Row: {
          check_count: number
          confidence: number
          content_type: string
          created_at: string
          discovered_scan_id: string | null
          domain: string
          evidence: NonNullable<Json>
          first_seen_at: string
          id: string
          incident_count: number
          indicators: NonNullable<Json>
          last_checked_at: string | null
          last_seen_at: string
          monitor_enabled: boolean
          monitor_interval_minutes: number
          next_check_at: string
          page_title: string | null
          parent_source_id: string | null
          platform: string | null
          risk_level: string
          risk_score: number
          screenshot_url: string | null
          source_kind: string
          status: string
          tracked_titles: string[]
          updated_at: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          check_count?: number
          confidence?: number
          content_type?: string
          created_at?: string
          discovered_scan_id?: string | null
          domain: string
          evidence?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          incident_count?: number
          indicators?: NonNullable<Json>
          last_checked_at?: string | null
          last_seen_at?: string
          monitor_enabled?: boolean
          monitor_interval_minutes?: number
          next_check_at?: string
          page_title?: string | null
          parent_source_id?: string | null
          platform?: string | null
          risk_level?: string
          risk_score?: number
          screenshot_url?: string | null
          source_kind?: string
          status?: string
          tracked_titles?: string[]
          updated_at?: string
          url: string
          user_id: string
        }
        Update: {
          check_count?: number
          confidence?: number
          content_type?: string
          created_at?: string
          discovered_scan_id?: string | null
          domain?: string
          evidence?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          incident_count?: number
          indicators?: NonNullable<Json>
          last_checked_at?: string | null
          last_seen_at?: string
          monitor_enabled?: boolean
          monitor_interval_minutes?: number
          next_check_at?: string
          page_title?: string | null
          parent_source_id?: string | null
          platform?: string | null
          risk_level?: string
          risk_score?: number
          screenshot_url?: string | null
          source_kind?: string
          status?: string
          tracked_titles?: string[]
          updated_at?: string
          url?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "distribution_sources_discovered_scan_id_fkey"
            columns: ["discovered_scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distribution_sources_parent_source_id_fkey"
            columns: ["parent_source_id"]
            isOneToOne: false
            referencedRelation: "distribution_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      dmca_submissions: {
        Row: {
          copyright_basis: string
          created_at: string
          enforcement_request_id: string | null
          external_reference: string | null
          id: string
          package_path: string | null
          platform: string
          protected_asset_id: string | null
          response: Json | null
          submission_status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          copyright_basis: string
          created_at?: string
          enforcement_request_id?: string | null
          external_reference?: string | null
          id?: string
          package_path?: string | null
          platform: string
          protected_asset_id?: string | null
          response?: Json | null
          submission_status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          copyright_basis?: string
          created_at?: string
          enforcement_request_id?: string | null
          external_reference?: string | null
          id?: string
          package_path?: string | null
          platform?: string
          protected_asset_id?: string | null
          response?: Json | null
          submission_status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dmca_submissions_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dmca_submissions_protected_asset_id_fkey"
            columns: ["protected_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      domain_enforcement_routes: {
        Row: {
          abuse_email: string | null
          authoritative_source_url: string | null
          confidence: number | null
          contact: string | null
          contact_type: string | null
          copyright_email: string | null
          created_at: string
          discovered_at: string | null
          discovery_case_id: string | null
          discovery_finding_id: string | null
          discovery_finding_url: string | null
          discovery_source_type: string | null
          domain: string
          evidence_snapshot: NonNullable<Json>
          hosting_provider: string | null
          id: string
          last_checked_at: string | null
          notes: string | null
          platform_kind: string | null
          preferred_method: string | null
          recipient_email: string | null
          registrar: string | null
          rejected_reason: string | null
          reverify_due_at: string | null
          route_type: string
          source_url: string | null
          updated_at: string
          verification_method: string | null
          verification_status: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          abuse_email?: string | null
          authoritative_source_url?: string | null
          confidence?: number | null
          contact?: string | null
          contact_type?: string | null
          copyright_email?: string | null
          created_at?: string
          discovered_at?: string | null
          discovery_case_id?: string | null
          discovery_finding_id?: string | null
          discovery_finding_url?: string | null
          discovery_source_type?: string | null
          domain: string
          evidence_snapshot?: NonNullable<Json>
          hosting_provider?: string | null
          id?: string
          last_checked_at?: string | null
          notes?: string | null
          platform_kind?: string | null
          preferred_method?: string | null
          recipient_email?: string | null
          registrar?: string | null
          rejected_reason?: string | null
          reverify_due_at?: string | null
          route_type?: string
          source_url?: string | null
          updated_at?: string
          verification_method?: string | null
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          abuse_email?: string | null
          authoritative_source_url?: string | null
          confidence?: number | null
          contact?: string | null
          contact_type?: string | null
          copyright_email?: string | null
          created_at?: string
          discovered_at?: string | null
          discovery_case_id?: string | null
          discovery_finding_id?: string | null
          discovery_finding_url?: string | null
          discovery_source_type?: string | null
          domain?: string
          evidence_snapshot?: NonNullable<Json>
          hosting_provider?: string | null
          id?: string
          last_checked_at?: string | null
          notes?: string | null
          platform_kind?: string | null
          preferred_method?: string | null
          recipient_email?: string | null
          registrar?: string | null
          rejected_reason?: string | null
          reverify_due_at?: string | null
          route_type?: string
          source_url?: string | null
          updated_at?: string
          verification_method?: string | null
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      eip_account_access: {
        Row: {
          enabled: boolean
          requested_at: string | null
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          requested_at?: string | null
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          enabled?: boolean
          requested_at?: string | null
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      eip_engine_status: {
        Row: {
          config_sha256: string | null
          engine_version: string | null
          error_code: string | null
          expected_engine_version: string | null
          id: number
          last_checked_at: string | null
          last_ok_at: string | null
          models_loaded: boolean | null
          research_base_version: string | null
          status: string
          worker_heartbeat_at: string | null
        }
        ComputedFields: never
        Insert: {
          config_sha256?: string | null
          engine_version?: string | null
          error_code?: string | null
          expected_engine_version?: string | null
          id?: number
          last_checked_at?: string | null
          last_ok_at?: string | null
          models_loaded?: boolean | null
          research_base_version?: string | null
          status?: string
          worker_heartbeat_at?: string | null
        }
        Update: {
          config_sha256?: string | null
          engine_version?: string | null
          error_code?: string | null
          expected_engine_version?: string | null
          id?: number
          last_checked_at?: string | null
          last_ok_at?: string | null
          models_loaded?: boolean | null
          research_base_version?: string | null
          status?: string
          worker_heartbeat_at?: string | null
        }
        Relationships: []
      }
      eip_evaluations: {
        Row: {
          created_at: string
          duration_ms: number | null
          evaluation_version: string
          id: string
          identity_evaluation: string | null
          is_initial: boolean
          job_id: string
          reason_codes: string[]
          status: string
          transformation_robustness: string | null
          visual_quality: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          evaluation_version: string
          id?: string
          identity_evaluation?: string | null
          is_initial?: boolean
          job_id: string
          reason_codes?: string[]
          status: string
          transformation_robustness?: string | null
          visual_quality?: string | null
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          evaluation_version?: string
          id?: string
          identity_evaluation?: string | null
          is_initial?: boolean
          job_id?: string
          reason_codes?: string[]
          status?: string
          transformation_robustness?: string | null
          visual_quality?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eip_evaluations_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "eip_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      eip_jobs: {
        Row: {
          attempt_count: number
          authorization_ref: string
          authorized_identity: string | null
          certificate_id: string | null
          claimed_at: string | null
          completed_at: string | null
          config_sha256: string | null
          created_at: string
          current_stage: string | null
          engine_job_id: string | null
          engine_version: string | null
          error_code: string | null
          error_message: string | null
          evaluation_version: string | null
          heartbeat_at: string | null
          height: number | null
          id: string
          image_name: string
          manifest: Json | null
          mime_type: string
          original_sha256: string
          protected_sha256: string | null
          protected_storage_path: string | null
          reason_codes: string[]
          research_base_version: string | null
          size_bytes: number | null
          started_at: string | null
          status: string
          storage_path: string
          user_id: string
          width: number | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          authorization_ref: string
          authorized_identity?: string | null
          certificate_id?: string | null
          claimed_at?: string | null
          completed_at?: string | null
          config_sha256?: string | null
          created_at?: string
          current_stage?: string | null
          engine_job_id?: string | null
          engine_version?: string | null
          error_code?: string | null
          error_message?: string | null
          evaluation_version?: string | null
          heartbeat_at?: string | null
          height?: number | null
          id?: string
          image_name: string
          manifest?: Json | null
          mime_type: string
          original_sha256: string
          protected_sha256?: string | null
          protected_storage_path?: string | null
          reason_codes?: string[]
          research_base_version?: string | null
          size_bytes?: number | null
          started_at?: string | null
          status?: string
          storage_path: string
          user_id: string
          width?: number | null
          worker_id?: string | null
        }
        Update: {
          attempt_count?: number
          authorization_ref?: string
          authorized_identity?: string | null
          certificate_id?: string | null
          claimed_at?: string | null
          completed_at?: string | null
          config_sha256?: string | null
          created_at?: string
          current_stage?: string | null
          engine_job_id?: string | null
          engine_version?: string | null
          error_code?: string | null
          error_message?: string | null
          evaluation_version?: string | null
          heartbeat_at?: string | null
          height?: number | null
          id?: string
          image_name?: string
          manifest?: Json | null
          mime_type?: string
          original_sha256?: string
          protected_sha256?: string | null
          protected_storage_path?: string | null
          reason_codes?: string[]
          research_base_version?: string | null
          size_bytes?: number | null
          started_at?: string | null
          status?: string
          storage_path?: string
          user_id?: string
          width?: number | null
          worker_id?: string | null
        }
        Relationships: []
      }
      eip_ops_log: {
        Row: {
          created_at: string
          detail: string | null
          error_code: string
          id: number
          job_id: string | null
          reevaluation_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          error_code: string
          id?: number
          job_id?: string | null
          reevaluation_id?: string | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          error_code?: string
          id?: number
          job_id?: string | null
          reevaluation_id?: string | null
        }
        Relationships: []
      }
      eip_reevaluation_requests: {
        Row: {
          attempt_count: number
          claimed_at: string | null
          created_at: string
          engine_evaluation_id: string | null
          error_code: string | null
          heartbeat_at: string | null
          id: string
          job_id: string
          requested_by: string
          status: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          claimed_at?: string | null
          created_at?: string
          engine_evaluation_id?: string | null
          error_code?: string | null
          heartbeat_at?: string | null
          id?: string
          job_id: string
          requested_by: string
          status?: string
          worker_id?: string | null
        }
        Update: {
          attempt_count?: number
          claimed_at?: string | null
          created_at?: string
          engine_evaluation_id?: string | null
          error_code?: string | null
          heartbeat_at?: string | null
          id?: string
          job_id?: string
          requested_by?: string
          status?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eip_reevaluation_requests_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "eip_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_actions: {
        Row: {
          action_type: string
          actor_id: string
          created_at: string
          enforcement_request_id: string | null
          evidence_ids: string[]
          generated_files: NonNullable<Json>
          id: string
          payload: NonNullable<Json>
          platform: string | null
          submission_status: string | null
          target_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          actor_id: string
          created_at?: string
          enforcement_request_id?: string | null
          evidence_ids?: string[]
          generated_files?: NonNullable<Json>
          id?: string
          payload?: NonNullable<Json>
          platform?: string | null
          submission_status?: string | null
          target_url?: string | null
          user_id: string
        }
        Update: {
          action_type?: string
          actor_id?: string
          created_at?: string
          enforcement_request_id?: string | null
          evidence_ids?: string[]
          generated_files?: NonNullable<Json>
          id?: string
          payload?: NonNullable<Json>
          platform?: string | null
          submission_status?: string | null
          target_url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_actions_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_cases: {
        Row: {
          attempts: number
          authorization_status: string | null
          connector_id: string | null
          created_at: string
          domain: string | null
          eligibility_reason: Json | null
          eligibility_status: string | null
          enforcement_basis: string | null
          id: string
          idempotency_key: string | null
          last_verification_at: string | null
          next_verification_at: string | null
          platform: string | null
          protected_asset_id: string | null
          reupload_count: number
          scan_hit_id: string | null
          selected_route: string | null
          status: string
          target_url: string
          updated_at: string
          user_id: string
          verification_details: Json | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          authorization_status?: string | null
          connector_id?: string | null
          created_at?: string
          domain?: string | null
          eligibility_reason?: Json | null
          eligibility_status?: string | null
          enforcement_basis?: string | null
          id?: string
          idempotency_key?: string | null
          last_verification_at?: string | null
          next_verification_at?: string | null
          platform?: string | null
          protected_asset_id?: string | null
          reupload_count?: number
          scan_hit_id?: string | null
          selected_route?: string | null
          status?: string
          target_url: string
          updated_at?: string
          user_id: string
          verification_details?: Json | null
        }
        Update: {
          attempts?: number
          authorization_status?: string | null
          connector_id?: string | null
          created_at?: string
          domain?: string | null
          eligibility_reason?: Json | null
          eligibility_status?: string | null
          enforcement_basis?: string | null
          id?: string
          idempotency_key?: string | null
          last_verification_at?: string | null
          next_verification_at?: string | null
          platform?: string | null
          protected_asset_id?: string | null
          reupload_count?: number
          scan_hit_id?: string | null
          selected_route?: string | null
          status?: string
          target_url?: string
          updated_at?: string
          user_id?: string
          verification_details?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_cases_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_email_deliveries: {
        Row: {
          attachments: NonNullable<Json>
          case_id: string | null
          created_at: string
          delivery_status: string
          destination_email: string
          enforcement_request_id: string | null
          error: string | null
          from_email: string
          id: string
          intended_recipient: string
          metadata: NonNullable<Json>
          provider: string
          provider_message_id: string | null
          sent_at: string | null
          subject: string
          test_mode: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          case_id?: string | null
          created_at?: string
          delivery_status?: string
          destination_email: string
          enforcement_request_id?: string | null
          error?: string | null
          from_email: string
          id?: string
          intended_recipient: string
          metadata?: NonNullable<Json>
          provider?: string
          provider_message_id?: string | null
          sent_at?: string | null
          subject: string
          test_mode?: boolean
          user_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          case_id?: string | null
          created_at?: string
          delivery_status?: string
          destination_email?: string
          enforcement_request_id?: string | null
          error?: string | null
          from_email?: string
          id?: string
          intended_recipient?: string
          metadata?: NonNullable<Json>
          provider?: string
          provider_message_id?: string | null
          sent_at?: string | null
          subject?: string
          test_mode?: boolean
          user_id?: string
        }
        Relationships: []
      }
      enforcement_events: {
        Row: {
          actor_type: string
          authorization_id: string | null
          case_id: string | null
          connector_id: string | null
          created_at: string
          enforcement_basis: string | null
          event_type: string
          id: string
          metadata: NonNullable<Json>
          new_state: string | null
          previous_state: string | null
          protected_asset_id: string | null
          target_url: string | null
          user_id: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_type?: string
          authorization_id?: string | null
          case_id?: string | null
          connector_id?: string | null
          created_at?: string
          enforcement_basis?: string | null
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          new_state?: string | null
          previous_state?: string | null
          protected_asset_id?: string | null
          target_url?: string | null
          user_id: string
          worker_id?: string | null
        }
        Update: {
          actor_type?: string
          authorization_id?: string | null
          case_id?: string | null
          connector_id?: string | null
          created_at?: string
          enforcement_basis?: string | null
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          new_state?: string | null
          previous_state?: string | null
          protected_asset_id?: string | null
          target_url?: string | null
          user_id?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_events_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "enforcement_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_evidence: {
        Row: {
          created_at: string
          enforcement_request_id: string
          evidence_type: string
          id: string
          payload: NonNullable<Json>
          reference: string | null
          storage_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enforcement_request_id: string
          evidence_type: string
          id?: string
          payload?: NonNullable<Json>
          reference?: string | null
          storage_path?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          enforcement_request_id?: string
          evidence_type?: string
          id?: string
          payload?: NonNullable<Json>
          reference?: string | null
          storage_path?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_evidence_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_jobs: {
        Row: {
          attempts: number
          case_id: string | null
          created_at: string
          error: string | null
          id: string
          job_type: string
          locked_at: string | null
          locked_by: string | null
          max_attempts: number
          payload: NonNullable<Json>
          scheduled_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          case_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          job_type: string
          locked_at?: string | null
          locked_by?: string | null
          max_attempts?: number
          payload?: NonNullable<Json>
          scheduled_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number
          case_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          job_type?: string
          locked_at?: string | null
          locked_by?: string | null
          max_attempts?: number
          payload?: NonNullable<Json>
          scheduled_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_jobs_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "enforcement_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_package_items: {
        Row: {
          bytes: number | null
          enforcement_request_id: string
          generated_at: string
          id: string
          kind: string
          sha256: string | null
          storage_bucket: string
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bytes?: number | null
          enforcement_request_id: string
          generated_at?: string
          id?: string
          kind: string
          sha256?: string | null
          storage_bucket?: string
          storage_path: string
          user_id: string
        }
        Update: {
          bytes?: number | null
          enforcement_request_id?: string
          generated_at?: string
          id?: string
          kind?: string
          sha256?: string | null
          storage_bucket?: string
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_package_items_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_presend_audit: {
        Row: {
          asset_approval_id: string | null
          asset_approval_reference: string | null
          authoritative_source_url: string | null
          case_id: string | null
          client_authorization_id: string | null
          client_authorization_reference: string | null
          created_at: string
          delivery_events: NonNullable<Json>
          enforcement_ground: string | null
          enforcement_request_id: string | null
          evidence_reference: string | null
          evidence_snapshot_ref: NonNullable<Json>
          failed_conditions: NonNullable<Json>
          finding_id: string | null
          gate_result: string
          gate_snapshot: NonNullable<Json>
          id: string
          idempotency_key: string
          infringing_host: string | null
          infringing_url: string
          live_enabled: boolean
          notice_hash: string | null
          notice_subject: string | null
          operator_approved_by: string | null
          protected_asset_id: string | null
          provider_message_id: string | null
          recipient: string | null
          recipient_verification_method: string | null
          recipient_verified_at: string | null
          reply_to: string | null
          reply_to_verified: boolean
          submission_status: string | null
          submitted_at: string | null
          test_mode: boolean
          transport: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_approval_id?: string | null
          asset_approval_reference?: string | null
          authoritative_source_url?: string | null
          case_id?: string | null
          client_authorization_id?: string | null
          client_authorization_reference?: string | null
          created_at?: string
          delivery_events?: NonNullable<Json>
          enforcement_ground?: string | null
          enforcement_request_id?: string | null
          evidence_reference?: string | null
          evidence_snapshot_ref?: NonNullable<Json>
          failed_conditions?: NonNullable<Json>
          finding_id?: string | null
          gate_result: string
          gate_snapshot?: NonNullable<Json>
          id?: string
          idempotency_key: string
          infringing_host?: string | null
          infringing_url: string
          live_enabled?: boolean
          notice_hash?: string | null
          notice_subject?: string | null
          operator_approved_by?: string | null
          protected_asset_id?: string | null
          provider_message_id?: string | null
          recipient?: string | null
          recipient_verification_method?: string | null
          recipient_verified_at?: string | null
          reply_to?: string | null
          reply_to_verified?: boolean
          submission_status?: string | null
          submitted_at?: string | null
          test_mode?: boolean
          transport?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          asset_approval_id?: string | null
          asset_approval_reference?: string | null
          authoritative_source_url?: string | null
          case_id?: string | null
          client_authorization_id?: string | null
          client_authorization_reference?: string | null
          created_at?: string
          delivery_events?: NonNullable<Json>
          enforcement_ground?: string | null
          enforcement_request_id?: string | null
          evidence_reference?: string | null
          evidence_snapshot_ref?: NonNullable<Json>
          failed_conditions?: NonNullable<Json>
          finding_id?: string | null
          gate_result?: string
          gate_snapshot?: NonNullable<Json>
          id?: string
          idempotency_key?: string
          infringing_host?: string | null
          infringing_url?: string
          live_enabled?: boolean
          notice_hash?: string | null
          notice_subject?: string | null
          operator_approved_by?: string | null
          protected_asset_id?: string | null
          provider_message_id?: string | null
          recipient?: string | null
          recipient_verification_method?: string | null
          recipient_verified_at?: string | null
          reply_to?: string | null
          reply_to_verified?: boolean
          submission_status?: string | null
          submitted_at?: string | null
          test_mode?: boolean
          transport?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      enforcement_production_approvals: {
        Row: {
          active: boolean
          approval_reference: string
          approved_at: string
          approved_by: string | null
          created_at: string
          id: string
          notes: string | null
          protected_asset_id: string | null
          revoked_at: string | null
          rights_evidence_ref: string | null
          scope: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          approval_reference: string
          approved_at?: string
          approved_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          protected_asset_id?: string | null
          revoked_at?: string | null
          rights_evidence_ref?: string | null
          scope: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          approval_reference?: string
          approved_at?: string
          approved_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          protected_asset_id?: string | null
          revoked_at?: string | null
          rights_evidence_ref?: string | null
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      enforcement_provider_events: {
        Row: {
          case_id: string | null
          created_at: string
          delivery_id: string | null
          event_type: string
          id: string
          normalized_type: string
          occurred_at: string
          payload: NonNullable<Json>
          provider: string
          provider_message_id: string | null
          reason: string | null
          recipient: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          case_id?: string | null
          created_at?: string
          delivery_id?: string | null
          event_type: string
          id?: string
          normalized_type: string
          occurred_at?: string
          payload?: NonNullable<Json>
          provider?: string
          provider_message_id?: string | null
          reason?: string | null
          recipient?: string | null
          user_id?: string | null
        }
        Update: {
          case_id?: string | null
          created_at?: string
          delivery_id?: string | null
          event_type?: string
          id?: string
          normalized_type?: string
          occurred_at?: string
          payload?: NonNullable<Json>
          provider?: string
          provider_message_id?: string | null
          reason?: string | null
          recipient?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      enforcement_recipient_allowlist: {
        Row: {
          active: boolean
          approved_at: string
          approved_by: string | null
          created_at: string
          entry_type: string
          id: string
          notes: string | null
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          approved_at?: string
          approved_by?: string | null
          created_at?: string
          entry_type: string
          id?: string
          notes?: string | null
          updated_at?: string
          value: string
        }
        Update: {
          active?: boolean
          approved_at?: string
          approved_by?: string | null
          created_at?: string
          entry_type?: string
          id?: string
          notes?: string | null
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      enforcement_requests: {
        Row: {
          authorization_pdf_path: string | null
          automation_job_id: string | null
          automation_status:
            | Database["public"]["Enums"]["automation_job_status"]
            | null
          created_at: string
          evidence_pdf_path: string | null
          evidence_refs: NonNullable<Json>
          human_submitted_at: string | null
          human_submitted_by: string | null
          id: string
          metadata: NonNullable<Json>
          method: string
          package_generated_at: string | null
          package_hash: string | null
          platform: string
          platform_complaint_json: Json | null
          platform_complaint_pdf_path: string | null
          responded_at: string | null
          response_notes: string | null
          scan_hit_id: string | null
          status: string
          submission_status: string
          submitted_at: string | null
          target_url: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          authorization_pdf_path?: string | null
          automation_job_id?: string | null
          automation_status?:
            | Database["public"]["Enums"]["automation_job_status"]
            | null
          created_at?: string
          evidence_pdf_path?: string | null
          evidence_refs?: NonNullable<Json>
          human_submitted_at?: string | null
          human_submitted_by?: string | null
          id?: string
          metadata?: NonNullable<Json>
          method: string
          package_generated_at?: string | null
          package_hash?: string | null
          platform: string
          platform_complaint_json?: Json | null
          platform_complaint_pdf_path?: string | null
          responded_at?: string | null
          response_notes?: string | null
          scan_hit_id?: string | null
          status?: string
          submission_status?: string
          submitted_at?: string | null
          target_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          authorization_pdf_path?: string | null
          automation_job_id?: string | null
          automation_status?:
            | Database["public"]["Enums"]["automation_job_status"]
            | null
          created_at?: string
          evidence_pdf_path?: string | null
          evidence_refs?: NonNullable<Json>
          human_submitted_at?: string | null
          human_submitted_by?: string | null
          id?: string
          metadata?: NonNullable<Json>
          method?: string
          package_generated_at?: string | null
          package_hash?: string | null
          platform?: string
          platform_complaint_json?: Json | null
          platform_complaint_pdf_path?: string | null
          responded_at?: string | null
          response_notes?: string | null
          scan_hit_id?: string | null
          status?: string
          submission_status?: string
          submitted_at?: string | null
          target_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_requests_automation_job_id_fkey"
            columns: ["automation_job_id"]
            isOneToOne: false
            referencedRelation: "automation_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enforcement_requests_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_review_queue: {
        Row: {
          case_id: string
          created_at: string
          decided_at: string | null
          id: string
          reason: Json | null
          review_status: string
          reviewer_id: string | null
          reviewer_notes: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          decided_at?: string | null
          id?: string
          reason?: Json | null
          review_status?: string
          reviewer_id?: string | null
          reviewer_notes?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          case_id?: string
          created_at?: string
          decided_at?: string | null
          id?: string
          reason?: Json | null
          review_status?: string
          reviewer_id?: string | null
          reviewer_notes?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_review_queue_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "enforcement_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_status_history: {
        Row: {
          created_at: string
          enforcement_request_id: string
          from_status: string | null
          id: string
          note: string | null
          to_status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enforcement_request_id: string
          from_status?: string | null
          id?: string
          note?: string | null
          to_status: string
          user_id: string
        }
        Update: {
          created_at?: string
          enforcement_request_id?: string
          from_status?: string | null
          id?: string
          note?: string | null
          to_status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_status_history_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_suppressions: {
        Row: {
          active: boolean
          created_at: string
          email: string
          id: string
          provider_event_id: string | null
          reason: string
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          email: string
          id?: string
          provider_event_id?: string | null
          reason: string
          source?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          email?: string
          id?: string
          provider_event_id?: string | null
          reason?: string
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_suppressions_provider_event_id_fkey"
            columns: ["provider_event_id"]
            isOneToOne: false
            referencedRelation: "enforcement_provider_events"
            referencedColumns: ["id"]
          },
        ]
      }
      enforcement_targets: {
        Row: {
          channel_name: string | null
          channel_url: string | null
          created_at: string
          enforcement_request_id: string
          id: string
          metadata: NonNullable<Json>
          platform: string
          scan_hit_id: string | null
          target_url: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_name?: string | null
          channel_url?: string | null
          created_at?: string
          enforcement_request_id: string
          id?: string
          metadata?: NonNullable<Json>
          platform: string
          scan_hit_id?: string | null
          target_url: string
          updated_at?: string
          user_id: string
        }
        Update: {
          channel_name?: string | null
          channel_url?: string | null
          created_at?: string
          enforcement_request_id?: string
          id?: string
          metadata?: NonNullable<Json>
          platform?: string
          scan_hit_id?: string | null
          target_url?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enforcement_targets_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enforcement_targets_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      enterprise_documents: {
        Row: {
          doc_type: Database["public"]["Enums"]["enterprise_doc_type_enum"]
          filename: string
          id: string
          mime: string | null
          size_bytes: number | null
          storage_path: string
          uploaded_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          doc_type: Database["public"]["Enums"]["enterprise_doc_type_enum"]
          filename: string
          id?: string
          mime?: string | null
          size_bytes?: number | null
          storage_path: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          doc_type?: Database["public"]["Enums"]["enterprise_doc_type_enum"]
          filename?: string
          id?: string
          mime?: string | null
          size_bytes?: number | null
          storage_path?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
      evidence_chain_of_custody: {
        Row: {
          action: string
          actor: string
          created_at: string
          destination_location: string | null
          event_at: string
          event_number: number
          evidence_object_id: string
          hash_after: string | null
          hash_before: string | null
          id: string
          signature_log_reference: string | null
          source_location: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          created_at?: string
          destination_location?: string | null
          event_at?: string
          event_number?: never
          evidence_object_id: string
          hash_after?: string | null
          hash_before?: string | null
          id?: string
          signature_log_reference?: string | null
          source_location?: string | null
          user_id: string
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          destination_location?: string | null
          event_at?: string
          event_number?: never
          evidence_object_id?: string
          hash_after?: string | null
          hash_before?: string | null
          id?: string
          signature_log_reference?: string | null
          source_location?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_chain_of_custody_evidence_object_id_fkey"
            columns: ["evidence_object_id"]
            isOneToOne: false
            referencedRelation: "evidence_objects"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_frames: {
        Row: {
          created_at: string
          frame_hash: string | null
          frame_url: string | null
          height: number | null
          id: string
          job_id: string
          storage_path: string | null
          timestamp_seconds: number | null
          user_id: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          frame_hash?: string | null
          frame_url?: string | null
          height?: number | null
          id?: string
          job_id: string
          storage_path?: string | null
          timestamp_seconds?: number | null
          user_id: string
          width?: number | null
        }
        Update: {
          created_at?: string
          frame_hash?: string | null
          frame_url?: string | null
          height?: number | null
          id?: string
          job_id?: string
          storage_path?: string | null
          timestamp_seconds?: number | null
          user_id?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "evidence_frames_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_item_reviews: {
        Row: {
          alleged_violation_type: string[]
          confidence_score: number | null
          content_context: string | null
          content_position: Database["public"]["Enums"]["evidence_content_position"]
          created_at: string
          exact_original_statement: string | null
          falsity_basis: string | null
          id: string
          legal_review_required: boolean
          recommended_action: string | null
          review_status: Database["public"]["Enums"]["evidence_review_status"]
          reviewed_at: string | null
          reviewer_declaration_signed: boolean
          reviewer_name: string | null
          reviewer_notes: string | null
          reviewer_role: string | null
          scan_hit_id: string
          speaker_identity: string | null
          statement_language: string | null
          statement_type: Database["public"]["Enums"]["evidence_statement_type"]
          supersedes_review_id: string | null
          supporting_facts: string | null
          target_person: string | null
          user_id: string
          verified_english_translation: string | null
          victim_impact: string | null
          video_end_timestamp: number | null
          video_start_timestamp: number | null
          violation_reason: string | null
        }
        ComputedFields: never
        Insert: {
          alleged_violation_type?: string[]
          confidence_score?: number | null
          content_context?: string | null
          content_position?: Database["public"]["Enums"]["evidence_content_position"]
          created_at?: string
          exact_original_statement?: string | null
          falsity_basis?: string | null
          id?: string
          legal_review_required?: boolean
          recommended_action?: string | null
          review_status?: Database["public"]["Enums"]["evidence_review_status"]
          reviewed_at?: string | null
          reviewer_declaration_signed?: boolean
          reviewer_name?: string | null
          reviewer_notes?: string | null
          reviewer_role?: string | null
          scan_hit_id: string
          speaker_identity?: string | null
          statement_language?: string | null
          statement_type?: Database["public"]["Enums"]["evidence_statement_type"]
          supersedes_review_id?: string | null
          supporting_facts?: string | null
          target_person?: string | null
          user_id: string
          verified_english_translation?: string | null
          victim_impact?: string | null
          video_end_timestamp?: number | null
          video_start_timestamp?: number | null
          violation_reason?: string | null
        }
        Update: {
          alleged_violation_type?: string[]
          confidence_score?: number | null
          content_context?: string | null
          content_position?: Database["public"]["Enums"]["evidence_content_position"]
          created_at?: string
          exact_original_statement?: string | null
          falsity_basis?: string | null
          id?: string
          legal_review_required?: boolean
          recommended_action?: string | null
          review_status?: Database["public"]["Enums"]["evidence_review_status"]
          reviewed_at?: string | null
          reviewer_declaration_signed?: boolean
          reviewer_name?: string | null
          reviewer_notes?: string | null
          reviewer_role?: string | null
          scan_hit_id?: string
          speaker_identity?: string | null
          statement_language?: string | null
          statement_type?: Database["public"]["Enums"]["evidence_statement_type"]
          supersedes_review_id?: string | null
          supporting_facts?: string | null
          target_person?: string | null
          user_id?: string
          verified_english_translation?: string | null
          victim_impact?: string | null
          video_end_timestamp?: number | null
          video_start_timestamp?: number | null
          violation_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evidence_item_reviews_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_item_reviews_supersedes_review_id_fkey"
            columns: ["supersedes_review_id"]
            isOneToOne: false
            referencedRelation: "evidence_item_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_objects: {
        Row: {
          acquisition_method: string | null
          captured_at: string
          collector_identity: string | null
          created_at: string
          file_size: number | null
          hash_generated_at: string | null
          hashing_algorithm: string
          id: string
          metadata: NonNullable<Json>
          mime_type: string | null
          object_type: string
          original_filename: string | null
          previous_hash: string | null
          scan_hit_id: string | null
          sha256: string | null
          source_url: string | null
          storage_object_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acquisition_method?: string | null
          captured_at: string
          collector_identity?: string | null
          created_at?: string
          file_size?: number | null
          hash_generated_at?: string | null
          hashing_algorithm?: string
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          object_type: string
          original_filename?: string | null
          previous_hash?: string | null
          scan_hit_id?: string | null
          sha256?: string | null
          source_url?: string | null
          storage_object_path?: string | null
          user_id: string
        }
        Update: {
          acquisition_method?: string | null
          captured_at?: string
          collector_identity?: string | null
          created_at?: string
          file_size?: number | null
          hash_generated_at?: string | null
          hashing_algorithm?: string
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          object_type?: string
          original_filename?: string | null
          previous_hash?: string | null
          scan_hit_id?: string | null
          sha256?: string | null
          source_url?: string | null
          storage_object_path?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_objects_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_report_exports: {
        Row: {
          created_at: string
          export_type: string
          final_pdf_sha256: string | null
          id: string
          manifest_path: string | null
          readiness_failures: string[]
          report_id: string
          scan_id: string | null
          storage_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          export_type: string
          final_pdf_sha256?: string | null
          id?: string
          manifest_path?: string | null
          readiness_failures?: string[]
          report_id: string
          scan_id?: string | null
          storage_path?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          export_type?: string
          final_pdf_sha256?: string | null
          id?: string
          manifest_path?: string | null
          readiness_failures?: string[]
          report_id?: string
          scan_id?: string | null
          storage_path?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_report_exports_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "scans"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_vault_items: {
        Row: {
          bytes: number | null
          case_id: string | null
          content_type: string | null
          created_at: string
          enforcement_request_id: string | null
          face_match_event_id: string | null
          id: string
          kind: string
          label: string | null
          metadata: Json | null
          s3_bucket: string
          s3_key: string
          scan_hit_id: string | null
          sha256: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bytes?: number | null
          case_id?: string | null
          content_type?: string | null
          created_at?: string
          enforcement_request_id?: string | null
          face_match_event_id?: string | null
          id?: string
          kind: string
          label?: string | null
          metadata?: Json | null
          s3_bucket: string
          s3_key: string
          scan_hit_id?: string | null
          sha256?: string | null
          user_id: string
        }
        Update: {
          bytes?: number | null
          case_id?: string | null
          content_type?: string | null
          created_at?: string
          enforcement_request_id?: string | null
          face_match_event_id?: string | null
          id?: string
          kind?: string
          label?: string | null
          metadata?: Json | null
          s3_bucket?: string
          s3_key?: string
          scan_hit_id?: string | null
          sha256?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_vault_items_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_vault_items_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_vault_items_face_match_event_id_fkey"
            columns: ["face_match_event_id"]
            isOneToOne: false
            referencedRelation: "face_match_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_vault_items_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      extracted_claims: {
        Row: {
          claimant: string | null
          created_at: string
          extracted_claim: string
          fact_check_status: string
          id: string
          job_id: string
          language: string | null
          original_statement: string
          transcript_segment_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claimant?: string | null
          created_at?: string
          extracted_claim: string
          fact_check_status?: string
          id?: string
          job_id: string
          language?: string | null
          original_statement: string
          transcript_segment_id?: string | null
          user_id: string
        }
        Update: {
          claimant?: string | null
          created_at?: string
          extracted_claim?: string
          fact_check_status?: string
          id?: string
          job_id?: string
          language?: string | null
          original_statement?: string
          transcript_segment_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "extracted_claims_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "extracted_claims_transcript_segment_id_fkey"
            columns: ["transcript_segment_id"]
            isOneToOne: false
            referencedRelation: "transcript_segments"
            referencedColumns: ["id"]
          },
        ]
      }
      face_enrollment_handoffs: {
        Row: {
          completed_at: string | null
          created_at: string
          expires_at: string
          id: string
          status: string
          token_hash: string
          used_at: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          status?: string
          token_hash: string
          used_at?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          status?: string
          token_hash?: string
          used_at?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      face_identity_candidate_clusters: {
        Row: {
          confirmed_reference_id: string | null
          created_at: string
          id: string
          representative_tile_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          tile_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confirmed_reference_id?: string | null
          created_at?: string
          id?: string
          representative_tile_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          tile_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          confirmed_reference_id?: string | null
          created_at?: string
          id?: string
          representative_tile_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          tile_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "face_identity_candidate_clusters_confirmed_reference_id_fkey"
            columns: ["confirmed_reference_id"]
            isOneToOne: false
            referencedRelation: "deepfake_reference_faces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "face_identity_candidate_clusters_representative_tile_id_fkey"
            columns: ["representative_tile_id"]
            isOneToOne: false
            referencedRelation: "protected_asset_grid_tiles"
            referencedColumns: ["id"]
          },
        ]
      }
      face_match_events: {
        Row: {
          bounding_box: Json | null
          collection_id: string
          context_notes: string | null
          created_at: string
          enforcement_request_id: string | null
          face_confidence: number | null
          id: string
          image_s3_bucket: string | null
          image_s3_key: string | null
          matched_asset_id: string | null
          matched_face_id: string | null
          matched_protected_face_id: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          scan_hit_id: string | null
          similarity: number | null
          source_type: string | null
          source_url: string | null
          threat_category: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bounding_box?: Json | null
          collection_id: string
          context_notes?: string | null
          created_at?: string
          enforcement_request_id?: string | null
          face_confidence?: number | null
          id?: string
          image_s3_bucket?: string | null
          image_s3_key?: string | null
          matched_asset_id?: string | null
          matched_face_id?: string | null
          matched_protected_face_id?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scan_hit_id?: string | null
          similarity?: number | null
          source_type?: string | null
          source_url?: string | null
          threat_category?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bounding_box?: Json | null
          collection_id?: string
          context_notes?: string | null
          created_at?: string
          enforcement_request_id?: string | null
          face_confidence?: number | null
          id?: string
          image_s3_bucket?: string | null
          image_s3_key?: string | null
          matched_asset_id?: string | null
          matched_face_id?: string | null
          matched_protected_face_id?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          scan_hit_id?: string | null
          similarity?: number | null
          source_type?: string | null
          source_url?: string | null
          threat_category?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "face_match_events_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "face_match_events_matched_asset_id_fkey"
            columns: ["matched_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "face_match_events_matched_protected_face_id_fkey"
            columns: ["matched_protected_face_id"]
            isOneToOne: false
            referencedRelation: "protected_faces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "face_match_events_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      fact_check_matches: {
        Row: {
          created_at: string
          extracted_claim_id: string
          id: string
          job_id: string
          language: string | null
          match_confidence: number | null
          publisher_name: string | null
          publisher_site: string | null
          raw: Json | null
          review_date: string | null
          review_title: string | null
          review_url: string | null
          reviewed_claim: string | null
          textual_rating: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extracted_claim_id: string
          id?: string
          job_id: string
          language?: string | null
          match_confidence?: number | null
          publisher_name?: string | null
          publisher_site?: string | null
          raw?: Json | null
          review_date?: string | null
          review_title?: string | null
          review_url?: string | null
          reviewed_claim?: string | null
          textual_rating?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          extracted_claim_id?: string
          id?: string
          job_id?: string
          language?: string | null
          match_confidence?: number | null
          publisher_name?: string | null
          publisher_site?: string | null
          raw?: Json | null
          review_date?: string | null
          review_title?: string | null
          review_url?: string | null
          reviewed_claim?: string | null
          textual_rating?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fact_check_matches_extracted_claim_id_fkey"
            columns: ["extracted_claim_id"]
            isOneToOne: false
            referencedRelation: "extracted_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fact_check_matches_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      finding_review_history: {
        Row: {
          action: string
          created_at: string
          finding_id: string
          from_severity: string | null
          from_status: string | null
          id: string
          notes: string | null
          reviewer_id: string
          to_severity: string | null
          to_status: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          created_at?: string
          finding_id: string
          from_severity?: string | null
          from_status?: string | null
          id?: string
          notes?: string | null
          reviewer_id: string
          to_severity?: string | null
          to_status: string
        }
        Update: {
          action?: string
          created_at?: string
          finding_id?: string
          from_severity?: string | null
          from_status?: string | null
          id?: string
          notes?: string | null
          reviewer_id?: string
          to_severity?: string | null
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "finding_review_history_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "timestamp_findings"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_reports: {
        Row: {
          created_at: string
          discovered_count: number
          eligible_count: number
          filters: NonNullable<Json>
          findings_count: number
          id: string
          kind: string
          module_key: string | null
          name: string
          not_eligible_count: number
          payload: Json | null
          pdf_url: string | null
          review_count: number
          run_completed_at: string | null
          run_started_at: string | null
          scan_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discovered_count?: number
          eligible_count?: number
          filters?: NonNullable<Json>
          findings_count?: number
          id?: string
          kind?: string
          module_key?: string | null
          name: string
          not_eligible_count?: number
          payload?: Json | null
          pdf_url?: string | null
          review_count?: number
          run_completed_at?: string | null
          run_started_at?: string | null
          scan_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          discovered_count?: number
          eligible_count?: number
          filters?: NonNullable<Json>
          findings_count?: number
          id?: string
          kind?: string
          module_key?: string | null
          name?: string
          not_eligible_count?: number
          payload?: Json | null
          pdf_url?: string | null
          review_count?: number
          run_completed_at?: string | null
          run_started_at?: string | null
          scan_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      internal_cron_secrets: {
        Row: {
          created_at: string
          name: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          token: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          name?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      kyc_verifications: {
        Row: {
          client_id: string | null
          country: string | null
          created_at: string
          document_type: string | null
          id: string
          provider_reference: string | null
          raw_webhook: Json | null
          review_reason: string | null
          session_url: string | null
          updated_at: string
          user_id: string
          veriff_session_id: string | null
          verification_date: string | null
          verification_status: Database["public"]["Enums"]["kyc_status"]
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          country?: string | null
          created_at?: string
          document_type?: string | null
          id?: string
          provider_reference?: string | null
          raw_webhook?: Json | null
          review_reason?: string | null
          session_url?: string | null
          updated_at?: string
          user_id: string
          veriff_session_id?: string | null
          verification_date?: string | null
          verification_status?: Database["public"]["Enums"]["kyc_status"]
        }
        Update: {
          client_id?: string | null
          country?: string | null
          created_at?: string
          document_type?: string | null
          id?: string
          provider_reference?: string | null
          raw_webhook?: Json | null
          review_reason?: string | null
          session_url?: string | null
          updated_at?: string
          user_id?: string
          veriff_session_id?: string | null
          verification_date?: string | null
          verification_status?: Database["public"]["Enums"]["kyc_status"]
        }
        Relationships: []
      }
      legal_cases: {
        Row: {
          attorney: string | null
          case_id: string | null
          case_number: string | null
          created_at: string
          enforcement_request_id: string | null
          filed_at: string | null
          id: string
          notes: string | null
          package_path: string | null
          stage: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attorney?: string | null
          case_id?: string | null
          case_number?: string | null
          created_at?: string
          enforcement_request_id?: string | null
          filed_at?: string | null
          id?: string
          notes?: string | null
          package_path?: string | null
          stage?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attorney?: string | null
          case_id?: string | null
          case_number?: string | null
          created_at?: string
          enforcement_request_id?: string | null
          filed_at?: string | null
          id?: string
          notes?: string | null
          package_path?: string | null
          stage?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "legal_cases_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legal_cases_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      multimedia_analysis_jobs: {
        Row: {
          actual_cost_cents: number
          api_calls_count: number
          canceled_reason: string | null
          confidence_by_axis: Json | null
          cost_estimate_usd: number
          created_at: string
          estimated_cost_cents: number
          finished_at: string | null
          id: string
          progress_message: string | null
          progress_percent: number
          reputation_score: number | null
          retention_expires_at: string | null
          risk_scores: NonNullable<Json>
          score_explanations: Json | null
          source_kind: string
          source_metadata: NonNullable<Json>
          source_ref: string
          stage_status: NonNullable<Json>
          started_at: string | null
          status: string
          target_aliases: string[]
          target_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_cost_cents?: number
          api_calls_count?: number
          canceled_reason?: string | null
          confidence_by_axis?: Json | null
          cost_estimate_usd?: number
          created_at?: string
          estimated_cost_cents?: number
          finished_at?: string | null
          id?: string
          progress_message?: string | null
          progress_percent?: number
          reputation_score?: number | null
          retention_expires_at?: string | null
          risk_scores?: NonNullable<Json>
          score_explanations?: Json | null
          source_kind: string
          source_metadata?: NonNullable<Json>
          source_ref: string
          stage_status?: NonNullable<Json>
          started_at?: string | null
          status?: string
          target_aliases?: string[]
          target_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          actual_cost_cents?: number
          api_calls_count?: number
          canceled_reason?: string | null
          confidence_by_axis?: Json | null
          cost_estimate_usd?: number
          created_at?: string
          estimated_cost_cents?: number
          finished_at?: string | null
          id?: string
          progress_message?: string | null
          progress_percent?: number
          reputation_score?: number | null
          retention_expires_at?: string | null
          risk_scores?: NonNullable<Json>
          score_explanations?: Json | null
          source_kind?: string
          source_metadata?: NonNullable<Json>
          source_ref?: string
          stage_status?: NonNullable<Json>
          started_at?: string | null
          status?: string
          target_aliases?: string[]
          target_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      multimedia_errors: {
        Row: {
          created_at: string
          error_code: string | null
          error_message: string | null
          id: string
          job_id: string
          provider: string | null
          raw: Json | null
          stage: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          id?: string
          job_id: string
          provider?: string | null
          raw?: Json | null
          stage: string
          user_id: string
        }
        Update: {
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          id?: string
          job_id?: string
          provider?: string | null
          raw?: Json | null
          stage?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "multimedia_errors_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      multimedia_uploads: {
        Row: {
          created_at: string
          filename: string
          id: string
          job_id: string | null
          mime_type: string
          organization: string | null
          permission_confirmed: boolean
          retention_policy: string
          retention_until: string | null
          sha256: string
          size_bytes: number
          storage_path: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filename: string
          id?: string
          job_id?: string | null
          mime_type: string
          organization?: string | null
          permission_confirmed?: boolean
          retention_policy?: string
          retention_until?: string | null
          sha256: string
          size_bytes: number
          storage_path: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filename?: string
          id?: string
          job_id?: string | null
          mime_type?: string
          organization?: string | null
          permission_confirmed?: boolean
          retention_policy?: string
          retention_until?: string | null
          sha256?: string
          size_bytes?: number
          storage_path?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "multimedia_uploads_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      narrative_clusters: {
        Row: {
          cluster_key: string
          combined_reach: number
          created_at: string
          dominant_source: string | null
          first_detected_at: string
          id: string
          latest_detected_at: string
          narrative_summary: string | null
          source_count: number
          sources: NonNullable<Json>
          target_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cluster_key: string
          combined_reach?: number
          created_at?: string
          dominant_source?: string | null
          first_detected_at?: string
          id?: string
          latest_detected_at?: string
          narrative_summary?: string | null
          source_count?: number
          sources?: NonNullable<Json>
          target_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cluster_key?: string
          combined_reach?: number
          created_at?: string
          dominant_source?: string | null
          first_detected_at?: string
          id?: string
          latest_detected_at?: string
          narrative_summary?: string | null
          source_count?: number
          sources?: NonNullable<Json>
          target_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ocr_results: {
        Row: {
          bounding_boxes: Json | null
          confidence: number | null
          created_at: string
          evidence_frame_id: string | null
          id: string
          job_id: string
          language_code: string | null
          text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bounding_boxes?: Json | null
          confidence?: number | null
          created_at?: string
          evidence_frame_id?: string | null
          id?: string
          job_id: string
          language_code?: string | null
          text: string
          user_id: string
        }
        Update: {
          bounding_boxes?: Json | null
          confidence?: number | null
          created_at?: string
          evidence_frame_id?: string | null
          id?: string
          job_id?: string
          language_code?: string | null
          text?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ocr_results_evidence_frame_id_fkey"
            columns: ["evidence_frame_id"]
            isOneToOne: false
            referencedRelation: "evidence_frames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ocr_results_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_assets: {
        Row: {
          asset_kind: Database["public"]["Enums"]["asset_kind_enum"]
          created_at: string
          id: string
          label: string
          metadata: NonNullable<Json>
          storage_path: string | null
          updated_at: string
          url: string | null
          user_id: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          asset_kind: Database["public"]["Enums"]["asset_kind_enum"]
          created_at?: string
          id?: string
          label: string
          metadata?: NonNullable<Json>
          storage_path?: string | null
          updated_at?: string
          url?: string | null
          user_id: string
          value?: string | null
        }
        Update: {
          asset_kind?: Database["public"]["Enums"]["asset_kind_enum"]
          created_at?: string
          id?: string
          label?: string
          metadata?: NonNullable<Json>
          storage_path?: string | null
          updated_at?: string
          url?: string | null
          user_id?: string
          value?: string | null
        }
        Relationships: []
      }
      onboarding_audit_log: {
        Row: {
          created_at: string
          event_type: string
          id: string
          ip_address: string | null
          payload: NonNullable<Json>
          step: number | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          ip_address?: string | null
          payload?: NonNullable<Json>
          step?: number | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          ip_address?: string | null
          payload?: NonNullable<Json>
          step?: number | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      onboarding_completion_notifications: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          provider_message_id: string | null
          recipient: string
          sent_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          provider_message_id?: string | null
          recipient: string
          sent_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          provider_message_id?: string | null
          recipient?: string
          sent_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      onboarding_progress: {
        Row: {
          created_at: string
          current_step: number
          onboarding_version: string
          overall_status: Database["public"]["Enums"]["onboarding_overall_status"]
          step_states: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_step?: number
          onboarding_version?: string
          overall_status?: Database["public"]["Enums"]["onboarding_overall_status"]
          step_states?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_step?: number
          onboarding_version?: string
          overall_status?: Database["public"]["Enums"]["onboarding_overall_status"]
          step_states?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      onboarding_v2_evidence: {
        Row: {
          created_at: string
          evidence_type: string
          filename: string | null
          id: string
          metadata: NonNullable<Json>
          mime_type: string | null
          reference_value: string | null
          status: string
          storage_path: string | null
          updated_at: string
          user_id: string
          verification_method: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_type: string
          filename?: string | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          reference_value?: string | null
          status?: string
          storage_path?: string | null
          updated_at?: string
          user_id: string
          verification_method?: string | null
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          evidence_type?: string
          filename?: string | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          reference_value?: string | null
          status?: string
          storage_path?: string | null
          updated_at?: string
          user_id?: string
          verification_method?: string | null
          verified_at?: string | null
        }
        Relationships: []
      }
      partner_agreements: {
        Row: {
          application_id: string
          created_at: string
          draft_s3_key: string
          eterna_signed_at: string | null
          eterna_signer_id: string | null
          generated_at: string
          id: string
          sha256: string | null
          signed_s3_key: string | null
          status: string
          updated_at: string
          user_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          application_id: string
          created_at?: string
          draft_s3_key: string
          eterna_signed_at?: string | null
          eterna_signer_id?: string | null
          generated_at?: string
          id?: string
          sha256?: string | null
          signed_s3_key?: string | null
          status?: string
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          application_id?: string
          created_at?: string
          draft_s3_key?: string
          eterna_signed_at?: string | null
          eterna_signer_id?: string | null
          generated_at?: string
          id?: string
          sha256?: string | null
          signed_s3_key?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "partner_agreements_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "partner_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_applications: {
        Row: {
          address: string | null
          assigned_partner_id: string | null
          business_email: string
          country: string
          created_at: string
          declarations: NonNullable<Json>
          expected_monthly_clients: number | null
          founder_name: string
          id: string
          id_document_s3_key: string | null
          industry: string | null
          ip_address: string | null
          legal_company_name: string
          partnership_type: string
          phone: string | null
          registration_number: string | null
          rep_name: string
          rep_title: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          signature_hash: string
          signature_text: string
          signed_at: string
          status: string
          territory: string | null
          trade_licence_s3_key: string | null
          trading_name: string | null
          updated_at: string
          user_agent: string | null
          user_id: string
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          assigned_partner_id?: string | null
          business_email: string
          country: string
          created_at?: string
          declarations?: NonNullable<Json>
          expected_monthly_clients?: number | null
          founder_name: string
          id?: string
          id_document_s3_key?: string | null
          industry?: string | null
          ip_address?: string | null
          legal_company_name: string
          partnership_type: string
          phone?: string | null
          registration_number?: string | null
          rep_name: string
          rep_title?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          signature_hash: string
          signature_text: string
          signed_at?: string
          status?: string
          territory?: string | null
          trade_licence_s3_key?: string | null
          trading_name?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id: string
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          assigned_partner_id?: string | null
          business_email?: string
          country?: string
          created_at?: string
          declarations?: NonNullable<Json>
          expected_monthly_clients?: number | null
          founder_name?: string
          id?: string
          id_document_s3_key?: string | null
          industry?: string | null
          ip_address?: string | null
          legal_company_name?: string
          partnership_type?: string
          phone?: string | null
          registration_number?: string | null
          rep_name?: string
          rep_title?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          signature_hash?: string
          signature_text?: string
          signed_at?: string
          status?: string
          territory?: string | null
          trade_licence_s3_key?: string | null
          trading_name?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id?: string
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      partner_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          application_id: string | null
          created_at: string
          id: string
          ip_address: string | null
          partner_id: string | null
          payload: Json | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          application_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          partner_id?: string | null
          payload?: Json | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          application_id?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          partner_id?: string | null
          payload?: Json | null
          user_agent?: string | null
        }
        Relationships: []
      }
      partner_commissions: {
        Row: {
          commission_inr: number
          created_at: string
          earned_at: string
          gross_inr: number
          id: string
          paid_at: string | null
          partner_id: string
          payout_ref: string | null
          referred_client_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commission_inr?: number
          created_at?: string
          earned_at?: string
          gross_inr?: number
          id?: string
          paid_at?: string | null
          partner_id: string
          payout_ref?: string | null
          referred_client_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          commission_inr?: number
          created_at?: string
          earned_at?: string
          gross_inr?: number
          id?: string
          paid_at?: string | null
          partner_id?: string
          payout_ref?: string | null
          referred_client_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_commissions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_profiles"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_commissions_referred_client_id_fkey"
            columns: ["referred_client_id"]
            isOneToOne: true
            referencedRelation: "partner_referred_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_profiles: {
        Row: {
          activated_at: string
          commission_pct: number
          created_at: string
          id: string
          legal_company_name: string
          partner_id: string
          referral_code: string
          status: string
          territory: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string
          commission_pct?: number
          created_at?: string
          id?: string
          legal_company_name: string
          partner_id: string
          referral_code: string
          status?: string
          territory?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          activated_at?: string
          commission_pct?: number
          created_at?: string
          id?: string
          legal_company_name?: string
          partner_id?: string
          referral_code?: string
          status?: string
          territory?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      partner_referred_clients: {
        Row: {
          cleared_at: string | null
          client_user_id: string | null
          commission_amount_inr: number | null
          created_at: string
          id: string
          lead_email: string
          lead_name: string | null
          lead_phone: string | null
          notes: string | null
          partner_id: string
          referral_code: string
          sale_amount_inr: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cleared_at?: string | null
          client_user_id?: string | null
          commission_amount_inr?: number | null
          created_at?: string
          id?: string
          lead_email: string
          lead_name?: string | null
          lead_phone?: string | null
          notes?: string | null
          partner_id: string
          referral_code: string
          sale_amount_inr?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          cleared_at?: string | null
          client_user_id?: string | null
          commission_amount_inr?: number | null
          created_at?: string
          id?: string
          lead_email?: string
          lead_name?: string | null
          lead_phone?: string | null
          notes?: string | null
          partner_id?: string
          referral_code?: string
          sale_amount_inr?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_referred_clients_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_profiles"
            referencedColumns: ["partner_id"]
          },
        ]
      }
      platform_credentials: {
        Row: {
          created_at: string
          id: string
          label: string | null
          last_verified_at: string | null
          login_email_ciphertext: string | null
          mfa_hint: string | null
          platform: Database["public"]["Enums"]["automation_platform"]
          status: Database["public"]["Enums"]["platform_credential_status"]
          storage_state_ciphertext: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          last_verified_at?: string | null
          login_email_ciphertext?: string | null
          mfa_hint?: string | null
          platform: Database["public"]["Enums"]["automation_platform"]
          status?: Database["public"]["Enums"]["platform_credential_status"]
          storage_state_ciphertext: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          last_verified_at?: string | null
          login_email_ciphertext?: string | null
          mfa_hint?: string | null
          platform?: Database["public"]["Enums"]["automation_platform"]
          status?: Database["public"]["Enums"]["platform_credential_status"]
          storage_state_ciphertext?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      platform_reports: {
        Row: {
          created_at: string
          enforcement_request_id: string | null
          external_reference: string | null
          form_payload: NonNullable<Json>
          id: string
          platform: string
          report_type: string
          response: Json | null
          submission_status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enforcement_request_id?: string | null
          external_reference?: string | null
          form_payload?: NonNullable<Json>
          id?: string
          platform: string
          report_type: string
          response?: Json | null
          submission_status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          enforcement_request_id?: string | null
          external_reference?: string | null
          form_payload?: NonNullable<Json>
          id?: string
          platform?: string
          report_type?: string
          response?: Json | null
          submission_status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "platform_reports_enforcement_request_id_fkey"
            columns: ["enforcement_request_id"]
            isOneToOne: false
            referencedRelation: "enforcement_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      preserved_evidence_media: {
        Row: {
          bytes: number
          capture_timestamp: string
          content_type: string
          created_at: string
          dedupe_key: string
          evidence_status: string
          face_similarity: number | null
          finding_id: string | null
          frame_index: number | null
          frame_timestamp_seconds: number | null
          id: string
          identity_confidence: number | null
          lead_id: string | null
          media_kind: string
          metadata: NonNullable<Json>
          perceptual_hash: string | null
          platform_domain: string | null
          s3_bucket: string
          s3_key: string
          scan_id: string | null
          sha256: string | null
          source_http_status: number | null
          source_media_url: string | null
          source_page_url: string
          source_reachable: boolean | null
          synthetic_confidence: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bytes?: number
          capture_timestamp?: string
          content_type?: string
          created_at?: string
          dedupe_key: string
          evidence_status?: string
          face_similarity?: number | null
          finding_id?: string | null
          frame_index?: number | null
          frame_timestamp_seconds?: number | null
          id?: string
          identity_confidence?: number | null
          lead_id?: string | null
          media_kind?: string
          metadata?: NonNullable<Json>
          perceptual_hash?: string | null
          platform_domain?: string | null
          s3_bucket: string
          s3_key: string
          scan_id?: string | null
          sha256?: string | null
          source_http_status?: number | null
          source_media_url?: string | null
          source_page_url: string
          source_reachable?: boolean | null
          synthetic_confidence?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bytes?: number
          capture_timestamp?: string
          content_type?: string
          created_at?: string
          dedupe_key?: string
          evidence_status?: string
          face_similarity?: number | null
          finding_id?: string | null
          frame_index?: number | null
          frame_timestamp_seconds?: number | null
          id?: string
          identity_confidence?: number | null
          lead_id?: string | null
          media_kind?: string
          metadata?: NonNullable<Json>
          perceptual_hash?: string | null
          platform_domain?: string | null
          s3_bucket?: string
          s3_key?: string
          scan_id?: string | null
          sha256?: string | null
          source_http_status?: number | null
          source_media_url?: string | null
          source_page_url?: string
          source_reachable?: boolean | null
          synthetic_confidence?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      production_submission_snapshots: {
        Row: {
          authorization_id: string | null
          case_id: string | null
          copyright_owner: string | null
          created_at: string
          enforcement_basis: string | null
          id: string
          notice_hash: string | null
          notice_subject: string | null
          protected_asset_id: string | null
          recipient: string | null
          target_domain: string | null
          target_url: string
          user_id: string
          verified_route: Json | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          authorization_id?: string | null
          case_id?: string | null
          copyright_owner?: string | null
          created_at?: string
          enforcement_basis?: string | null
          id?: string
          notice_hash?: string | null
          notice_subject?: string | null
          protected_asset_id?: string | null
          recipient?: string | null
          target_domain?: string | null
          target_url: string
          user_id: string
          verified_route?: Json | null
          worker_id?: string | null
        }
        Update: {
          authorization_id?: string | null
          case_id?: string | null
          copyright_owner?: string | null
          created_at?: string
          enforcement_basis?: string | null
          id?: string
          notice_hash?: string | null
          notice_subject?: string | null
          protected_asset_id?: string | null
          recipient?: string | null
          target_domain?: string | null
          target_url?: string
          user_id?: string
          verified_route?: Json | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_submission_snapshots_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "enforcement_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_cluster_members: {
        Row: {
          cluster_id: string
          created_at: string
          discovery_id: string
          id: string
          is_earliest_discovered: boolean
          link_evidence: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cluster_id: string
          created_at?: string
          discovery_id: string
          id?: string
          is_earliest_discovered?: boolean
          link_evidence?: NonNullable<Json>
        }
        Update: {
          cluster_id?: string
          created_at?: string
          discovery_id?: string
          id?: string
          is_earliest_discovered?: boolean
          link_evidence?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "prospect_cluster_members_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "prospect_propagation_clusters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_cluster_members_discovery_id_fkey"
            columns: ["discovery_id"]
            isOneToOne: false
            referencedRelation: "prospect_discoveries"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_discoveries: {
        Row: {
          author: string | null
          canonical_url: string
          classification: string | null
          classification_version: string | null
          content_fingerprint: string
          created_at: string
          discovery_method: string
          extraction_status: string | null
          family_key: string
          id: string
          identity_approved_at: string | null
          identity_approved_by: string | null
          identity_bucket: Database["public"]["Enums"]["prospect_identity_bucket"]
          identity_confidence: number
          identity_explanation: string | null
          identity_factors: NonNullable<Json>
          media_hash: string | null
          media_kind: string | null
          original_url: string
          page_excerpt: string | null
          platform: string | null
          prospect_id: string
          published_at: string | null
          retrieved_at: string
          scan_id: string
          snippet: string | null
          thumbnail_url: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          canonical_url: string
          classification?: string | null
          classification_version?: string | null
          content_fingerprint?: string
          created_at?: string
          discovery_method: string
          extraction_status?: string | null
          family_key: string
          id?: string
          identity_approved_at?: string | null
          identity_approved_by?: string | null
          identity_bucket?: Database["public"]["Enums"]["prospect_identity_bucket"]
          identity_confidence?: number
          identity_explanation?: string | null
          identity_factors?: NonNullable<Json>
          media_hash?: string | null
          media_kind?: string | null
          original_url: string
          page_excerpt?: string | null
          platform?: string | null
          prospect_id: string
          published_at?: string | null
          retrieved_at?: string
          scan_id: string
          snippet?: string | null
          thumbnail_url?: string | null
          title?: string | null
        }
        Update: {
          author?: string | null
          canonical_url?: string
          classification?: string | null
          classification_version?: string | null
          content_fingerprint?: string
          created_at?: string
          discovery_method?: string
          extraction_status?: string | null
          family_key?: string
          id?: string
          identity_approved_at?: string | null
          identity_approved_by?: string | null
          identity_bucket?: Database["public"]["Enums"]["prospect_identity_bucket"]
          identity_confidence?: number
          identity_explanation?: string | null
          identity_factors?: NonNullable<Json>
          media_hash?: string | null
          media_kind?: string | null
          original_url?: string
          page_excerpt?: string | null
          platform?: string | null
          prospect_id?: string
          published_at?: string | null
          retrieved_at?: string
          scan_id?: string
          snippet?: string | null
          thumbnail_url?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prospect_discoveries_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospect_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_discoveries_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_discovery_observations: {
        Row: {
          created_at: string
          discovery_id: string
          discovery_method: string | null
          family_key: string
          id: string
          provider: string
          provider_result_id: string | null
          query_purpose: string | null
          query_used: string | null
          raw_excerpt: string | null
          raw_url: string
          result_rank: number | null
          retrieved_at: string
          scan_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discovery_id: string
          discovery_method?: string | null
          family_key: string
          id?: string
          provider: string
          provider_result_id?: string | null
          query_purpose?: string | null
          query_used?: string | null
          raw_excerpt?: string | null
          raw_url: string
          result_rank?: number | null
          retrieved_at?: string
          scan_id: string
        }
        Update: {
          created_at?: string
          discovery_id?: string
          discovery_method?: string | null
          family_key?: string
          id?: string
          provider?: string
          provider_result_id?: string | null
          query_purpose?: string | null
          query_used?: string | null
          raw_excerpt?: string | null
          raw_url?: string
          result_rank?: number | null
          retrieved_at?: string
          scan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_discovery_observations_discovery_id_fkey"
            columns: ["discovery_id"]
            isOneToOne: false
            referencedRelation: "prospect_discoveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_discovery_observations_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_enrollment_packages: {
        Row: {
          account_type: string | null
          applied_at: string | null
          assigned_email: string | null
          client_user_id: string | null
          created_at: string
          created_by: string
          findings_imported: number
          id: string
          identity_snapshot: NonNullable<Json>
          invite_id: string | null
          linked_at: string | null
          profile_prefilled_at: string | null
          prospect_id: string
          scan_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          account_type?: string | null
          applied_at?: string | null
          assigned_email?: string | null
          client_user_id?: string | null
          created_at?: string
          created_by: string
          findings_imported?: number
          id?: string
          identity_snapshot: NonNullable<Json>
          invite_id?: string | null
          linked_at?: string | null
          profile_prefilled_at?: string | null
          prospect_id: string
          scan_id: string
          status?: string
        }
        Update: {
          account_type?: string | null
          applied_at?: string | null
          assigned_email?: string | null
          client_user_id?: string | null
          created_at?: string
          created_by?: string
          findings_imported?: number
          id?: string
          identity_snapshot?: NonNullable<Json>
          invite_id?: string | null
          linked_at?: string | null
          profile_prefilled_at?: string | null
          prospect_id?: string
          scan_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_enrollment_packages_invite_id_fkey"
            columns: ["invite_id"]
            isOneToOne: false
            referencedRelation: "signup_invites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_enrollment_packages_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospect_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_enrollment_packages_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: true
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_enrollment_transfers: {
        Row: {
          created_at: string
          finding_id: string | null
          id: string
          prospect_id: string
          scan_id: string
          target_id: string | null
          target_table: string
          target_user_id: string | null
          transferred_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          finding_id?: string | null
          id?: string
          prospect_id: string
          scan_id: string
          target_id?: string | null
          target_table: string
          target_user_id?: string | null
          transferred_by: string
        }
        Update: {
          created_at?: string
          finding_id?: string | null
          id?: string
          prospect_id?: string
          scan_id?: string
          target_id?: string | null
          target_table?: string
          target_user_id?: string | null
          transferred_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_enrollment_transfers_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "prospect_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_enrollment_transfers_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospect_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_enrollment_transfers_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_finding_evidence: {
        Row: {
          capture_kind: string | null
          capture_path: string | null
          content_hash: string | null
          created_at: string
          extracted_text: string | null
          finding_id: string
          id: string
          observed_at: string
          provenance: NonNullable<Json>
          scan_id: string
          source_url: string
        }
        ComputedFields: never
        Insert: {
          capture_kind?: string | null
          capture_path?: string | null
          content_hash?: string | null
          created_at?: string
          extracted_text?: string | null
          finding_id: string
          id?: string
          observed_at?: string
          provenance?: NonNullable<Json>
          scan_id: string
          source_url: string
        }
        Update: {
          capture_kind?: string | null
          capture_path?: string | null
          content_hash?: string | null
          created_at?: string
          extracted_text?: string | null
          finding_id?: string
          id?: string
          observed_at?: string
          provenance?: NonNullable<Json>
          scan_id?: string
          source_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_finding_evidence_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "prospect_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_finding_evidence_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_findings: {
        Row: {
          category: string
          classification_version: string
          confidence: number | null
          created_at: string
          detection_reason: string
          discovery_id: string
          id: string
          prospect_id: string
          scan_id: string
          severity: string | null
          staff_classification: string | null
          stage_key: string
          state: Database["public"]["Enums"]["prospect_finding_state"]
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          classification_version: string
          confidence?: number | null
          created_at?: string
          detection_reason: string
          discovery_id: string
          id?: string
          prospect_id: string
          scan_id: string
          severity?: string | null
          staff_classification?: string | null
          stage_key: string
          state?: Database["public"]["Enums"]["prospect_finding_state"]
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          category?: string
          classification_version?: string
          confidence?: number | null
          created_at?: string
          detection_reason?: string
          discovery_id?: string
          id?: string
          prospect_id?: string
          scan_id?: string
          severity?: string | null
          staff_classification?: string | null
          stage_key?: string
          state?: Database["public"]["Enums"]["prospect_finding_state"]
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prospect_findings_discovery_id_fkey"
            columns: ["discovery_id"]
            isOneToOne: false
            referencedRelation: "prospect_discoveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_findings_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospect_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_findings_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_identities: {
        Row: {
          aliases: string[]
          country_region: string | null
          created_at: string
          created_by: string
          display_name: string
          id: string
          identity_type: string
          known_handles: NonNullable<Json>
          known_profile_url: string | null
          known_website: string | null
          known_works: string[]
          linked_entities: string[]
          name_is_ambiguous: boolean
          normalized_name: string
          organization: string | null
          profession: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          country_region?: string | null
          created_at?: string
          created_by: string
          display_name: string
          id?: string
          identity_type?: string
          known_handles?: NonNullable<Json>
          known_profile_url?: string | null
          known_website?: string | null
          known_works?: string[]
          linked_entities?: string[]
          name_is_ambiguous?: boolean
          normalized_name: string
          organization?: string | null
          profession?: string | null
          updated_at?: string
        }
        Update: {
          aliases?: string[]
          country_region?: string | null
          created_at?: string
          created_by?: string
          display_name?: string
          id?: string
          identity_type?: string
          known_handles?: NonNullable<Json>
          known_profile_url?: string | null
          known_website?: string | null
          known_works?: string[]
          linked_entities?: string[]
          name_is_ambiguous?: boolean
          normalized_name?: string
          organization?: string | null
          profession?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      prospect_propagation_clusters: {
        Row: {
          cluster_key: string
          created_at: string
          earliest_discovery_id: string | null
          id: string
          member_count: number
          origin_established: boolean
          scan_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cluster_key: string
          created_at?: string
          earliest_discovery_id?: string | null
          id?: string
          member_count?: number
          origin_established?: boolean
          scan_id: string
          updated_at?: string
        }
        Update: {
          cluster_key?: string
          created_at?: string
          earliest_discovery_id?: string | null
          id?: string
          member_count?: number
          origin_established?: boolean
          scan_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_propagation_clusters_earliest_discovery_id_fkey"
            columns: ["earliest_discovery_id"]
            isOneToOne: false
            referencedRelation: "prospect_discoveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_propagation_clusters_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_risk_scores: {
        Row: {
          band: Database["public"]["Enums"]["prospect_risk_band"]
          computed_by: string | null
          coverage_state:
            | Database["public"]["Enums"]["prospect_coverage_state"]
            | null
          created_at: string
          factors: NonNullable<Json>
          findings_awaiting_verification: number
          findings_considered: number
          id: string
          model_version: string
          scan_id: string
          score_kind: Database["public"]["Enums"]["prospect_score_kind"]
          total_points: number
        }
        ComputedFields: never
        Insert: {
          band: Database["public"]["Enums"]["prospect_risk_band"]
          computed_by?: string | null
          coverage_state?:
            | Database["public"]["Enums"]["prospect_coverage_state"]
            | null
          created_at?: string
          factors?: NonNullable<Json>
          findings_awaiting_verification?: number
          findings_considered?: number
          id?: string
          model_version: string
          scan_id: string
          score_kind: Database["public"]["Enums"]["prospect_score_kind"]
          total_points?: number
        }
        Update: {
          band?: Database["public"]["Enums"]["prospect_risk_band"]
          computed_by?: string | null
          coverage_state?:
            | Database["public"]["Enums"]["prospect_coverage_state"]
            | null
          created_at?: string
          factors?: NonNullable<Json>
          findings_awaiting_verification?: number
          findings_considered?: number
          id?: string
          model_version?: string
          scan_id?: string
          score_kind?: Database["public"]["Enums"]["prospect_score_kind"]
          total_points?: number
        }
        Relationships: [
          {
            foreignKeyName: "prospect_risk_scores_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_scan_capabilities: {
        Row: {
          analysis_key: string
          candidates_considered: number
          created_at: string
          id: string
          reason: string | null
          scan_id: string
          status: Database["public"]["Enums"]["prospect_capability_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          analysis_key: string
          candidates_considered?: number
          created_at?: string
          id?: string
          reason?: string | null
          scan_id: string
          status: Database["public"]["Enums"]["prospect_capability_status"]
          updated_at?: string
        }
        Update: {
          analysis_key?: string
          candidates_considered?: number
          created_at?: string
          id?: string
          reason?: string | null
          scan_id?: string
          status?: Database["public"]["Enums"]["prospect_capability_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_scan_capabilities_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_scan_events: {
        Row: {
          created_at: string
          detail: Json | null
          family_key: string | null
          id: number
          level: string
          message: string
          scan_id: string
          stage: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: Json | null
          family_key?: string | null
          id?: number
          level?: string
          message: string
          scan_id: string
          stage?: string | null
        }
        Update: {
          created_at?: string
          detail?: Json | null
          family_key?: string | null
          id?: number
          level?: string
          message?: string
          scan_id?: string
          stage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prospect_scan_events_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_scan_sources: {
        Row: {
          created_at: string
          direct_access: boolean
          failure_reason: string | null
          family_key: string
          family_label: string
          id: string
          providers: string[]
          queries_issued: number
          raw_results: number
          scan_id: string
          state: Database["public"]["Enums"]["prospect_source_state"]
          unique_items: number
          updated_at: string
          weight_class: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direct_access?: boolean
          failure_reason?: string | null
          family_key: string
          family_label: string
          id?: string
          providers?: string[]
          queries_issued?: number
          raw_results?: number
          scan_id: string
          state?: Database["public"]["Enums"]["prospect_source_state"]
          unique_items?: number
          updated_at?: string
          weight_class?: string
        }
        Update: {
          created_at?: string
          direct_access?: boolean
          failure_reason?: string | null
          family_key?: string
          family_label?: string
          id?: string
          providers?: string[]
          queries_issued?: number
          raw_results?: number
          scan_id?: string
          state?: Database["public"]["Enums"]["prospect_source_state"]
          unique_items?: number
          updated_at?: string
          weight_class?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_scan_sources_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_scans: {
        Row: {
          aliases_used: string[]
          classification_version: string
          coverage_state:
            | Database["public"]["Enums"]["prospect_coverage_state"]
            | null
          created_at: string
          created_by: string
          error_message: string | null
          families_failed: number
          families_intended: number
          families_policy_disabled: number
          families_queried_ok: number
          families_unavailable: number
          finished_at: string | null
          id: string
          prospect_id: string
          query_terms: string[]
          source_family_set_version: string
          stage: string | null
          started_at: string | null
          status: Database["public"]["Enums"]["prospect_scan_status"]
          updated_at: string
          worker_lease_id: string | null
          worker_lease_until: string | null
        }
        ComputedFields: never
        Insert: {
          aliases_used?: string[]
          classification_version: string
          coverage_state?:
            | Database["public"]["Enums"]["prospect_coverage_state"]
            | null
          created_at?: string
          created_by: string
          error_message?: string | null
          families_failed?: number
          families_intended?: number
          families_policy_disabled?: number
          families_queried_ok?: number
          families_unavailable?: number
          finished_at?: string | null
          id?: string
          prospect_id: string
          query_terms?: string[]
          source_family_set_version: string
          stage?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["prospect_scan_status"]
          updated_at?: string
          worker_lease_id?: string | null
          worker_lease_until?: string | null
        }
        Update: {
          aliases_used?: string[]
          classification_version?: string
          coverage_state?:
            | Database["public"]["Enums"]["prospect_coverage_state"]
            | null
          created_at?: string
          created_by?: string
          error_message?: string | null
          families_failed?: number
          families_intended?: number
          families_policy_disabled?: number
          families_queried_ok?: number
          families_unavailable?: number
          finished_at?: string | null
          id?: string
          prospect_id?: string
          query_terms?: string[]
          source_family_set_version?: string
          stage?: string | null
          started_at?: string | null
          status?: Database["public"]["Enums"]["prospect_scan_status"]
          updated_at?: string
          worker_lease_id?: string | null
          worker_lease_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prospect_scans_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospect_identities"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_staff_decisions: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          discovery_id: string | null
          finding_id: string | null
          id: string
          new_state: string | null
          previous_state: string | null
          reason: string | null
          scan_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          discovery_id?: string | null
          finding_id?: string | null
          id?: string
          new_state?: string | null
          previous_state?: string | null
          reason?: string | null
          scan_id: string
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          discovery_id?: string | null
          finding_id?: string | null
          id?: string
          new_state?: string | null
          previous_state?: string | null
          reason?: string | null
          scan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_staff_decisions_discovery_id_fkey"
            columns: ["discovery_id"]
            isOneToOne: false
            referencedRelation: "prospect_discoveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_staff_decisions_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "prospect_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_staff_decisions_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "prospect_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      protected_asset_frames: {
        Row: {
          ahash: string | null
          created_at: string
          dhash: string | null
          frame_index: number
          height: number | null
          id: string
          metadata: NonNullable<Json>
          phash: string | null
          protected_asset_id: string
          sha256: string | null
          storage_path: string | null
          timestamp_seconds: number | null
          user_id: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          ahash?: string | null
          created_at?: string
          dhash?: string | null
          frame_index: number
          height?: number | null
          id?: string
          metadata?: NonNullable<Json>
          phash?: string | null
          protected_asset_id: string
          sha256?: string | null
          storage_path?: string | null
          timestamp_seconds?: number | null
          user_id: string
          width?: number | null
        }
        Update: {
          ahash?: string | null
          created_at?: string
          dhash?: string | null
          frame_index?: number
          height?: number | null
          id?: string
          metadata?: NonNullable<Json>
          phash?: string | null
          protected_asset_id?: string
          sha256?: string | null
          storage_path?: string | null
          timestamp_seconds?: number | null
          user_id?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "protected_asset_frames_protected_asset_id_fkey"
            columns: ["protected_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      protected_asset_grid_tiles: {
        Row: {
          captured_at: string
          cluster_id: string | null
          created_at: string
          crop_height: number
          crop_width: number
          crop_x: number
          crop_y: number
          face_bounding_box: Json | null
          face_classification: string
          face_confidence: number | null
          face_match_similarity: number | null
          id: string
          identity_status: string | null
          matched_reference_face_id: string | null
          parent_asset_id: string
          platform: string
          promoted_reference_id: string | null
          promotion_status: string
          retention_expires_at: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source_media_type: string
          source_type: string
          tile_index: number
          tile_phash: string | null
          tile_sha256: string | null
          tile_storage_path: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          captured_at: string
          cluster_id?: string | null
          created_at?: string
          crop_height: number
          crop_width: number
          crop_x: number
          crop_y: number
          face_bounding_box?: Json | null
          face_classification: string
          face_confidence?: number | null
          face_match_similarity?: number | null
          id?: string
          identity_status?: string | null
          matched_reference_face_id?: string | null
          parent_asset_id: string
          platform?: string
          promoted_reference_id?: string | null
          promotion_status?: string
          retention_expires_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_media_type?: string
          source_type?: string
          tile_index: number
          tile_phash?: string | null
          tile_sha256?: string | null
          tile_storage_path?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          captured_at?: string
          cluster_id?: string | null
          created_at?: string
          crop_height?: number
          crop_width?: number
          crop_x?: number
          crop_y?: number
          face_bounding_box?: Json | null
          face_classification?: string
          face_confidence?: number | null
          face_match_similarity?: number | null
          id?: string
          identity_status?: string | null
          matched_reference_face_id?: string | null
          parent_asset_id?: string
          platform?: string
          promoted_reference_id?: string | null
          promotion_status?: string
          retention_expires_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_media_type?: string
          source_type?: string
          tile_index?: number
          tile_phash?: string | null
          tile_sha256?: string | null
          tile_storage_path?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protected_asset_grid_tiles_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "face_identity_candidate_clusters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protected_asset_grid_tiles_matched_reference_face_id_fkey"
            columns: ["matched_reference_face_id"]
            isOneToOne: false
            referencedRelation: "deepfake_reference_faces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protected_asset_grid_tiles_parent_asset_id_fkey"
            columns: ["parent_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protected_asset_grid_tiles_promoted_reference_id_fkey"
            columns: ["promoted_reference_id"]
            isOneToOne: false
            referencedRelation: "deepfake_reference_faces"
            referencedColumns: ["id"]
          },
        ]
      }
      protected_asset_matches: {
        Row: {
          copyright_risk: number | null
          created_at: string
          evidence_frame_id: string | null
          fake_ad_indicator: boolean
          id: string
          impersonation_risk: number | null
          job_id: string
          match_type: string
          ocr_name_match: boolean
          protected_asset_id: string
          requires_review: boolean
          similarity: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          copyright_risk?: number | null
          created_at?: string
          evidence_frame_id?: string | null
          fake_ad_indicator?: boolean
          id?: string
          impersonation_risk?: number | null
          job_id: string
          match_type: string
          ocr_name_match?: boolean
          protected_asset_id: string
          requires_review?: boolean
          similarity: number
          user_id: string
        }
        Update: {
          copyright_risk?: number | null
          created_at?: string
          evidence_frame_id?: string | null
          fake_ad_indicator?: boolean
          id?: string
          impersonation_risk?: number | null
          job_id?: string
          match_type?: string
          ocr_name_match?: boolean
          protected_asset_id?: string
          requires_review?: boolean
          similarity?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protected_asset_matches_evidence_frame_id_fkey"
            columns: ["evidence_frame_id"]
            isOneToOne: false
            referencedRelation: "evidence_frames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protected_asset_matches_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protected_asset_matches_protected_asset_id_fkey"
            columns: ["protected_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      protected_assets: {
        Row: {
          active: boolean
          ahash: string | null
          created_at: string
          dhash: string | null
          discovered_account_id: string | null
          grid_processed_at: string | null
          grid_screenshot_status: string
          grid_tile_count: number
          hash_algorithm: string | null
          hashed_at: string | null
          id: string
          kind: string
          metadata: NonNullable<Json>
          name: string
          phash: string | null
          source_url: string | null
          storage_path: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          ahash?: string | null
          created_at?: string
          dhash?: string | null
          discovered_account_id?: string | null
          grid_processed_at?: string | null
          grid_screenshot_status?: string
          grid_tile_count?: number
          hash_algorithm?: string | null
          hashed_at?: string | null
          id?: string
          kind: string
          metadata?: NonNullable<Json>
          name: string
          phash?: string | null
          source_url?: string | null
          storage_path?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          ahash?: string | null
          created_at?: string
          dhash?: string | null
          discovered_account_id?: string | null
          grid_processed_at?: string | null
          grid_screenshot_status?: string
          grid_tile_count?: number
          hash_algorithm?: string | null
          hashed_at?: string | null
          id?: string
          kind?: string
          metadata?: NonNullable<Json>
          name?: string
          phash?: string | null
          source_url?: string | null
          storage_path?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protected_assets_discovered_account_id_fkey"
            columns: ["discovered_account_id"]
            isOneToOne: false
            referencedRelation: "discovered_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      protected_face_profiles: {
        Row: {
          collection_id: string
          created_at: string
          enrollment_date: string | null
          failure_at: string | null
          failure_code: string | null
          failure_reason: string | null
          id: string
          liveness_score: number | null
          liveness_session_id: string | null
          rekognition_user_id: string | null
          status: Database["public"]["Enums"]["face_profile_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id: string
          created_at?: string
          enrollment_date?: string | null
          failure_at?: string | null
          failure_code?: string | null
          failure_reason?: string | null
          id?: string
          liveness_score?: number | null
          liveness_session_id?: string | null
          rekognition_user_id?: string | null
          status?: Database["public"]["Enums"]["face_profile_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          collection_id?: string
          created_at?: string
          enrollment_date?: string | null
          failure_at?: string | null
          failure_code?: string | null
          failure_reason?: string | null
          id?: string
          liveness_score?: number | null
          liveness_session_id?: string | null
          rekognition_user_id?: string | null
          status?: Database["public"]["Enums"]["face_profile_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      protected_face_references: {
        Row: {
          created_at: string
          face_id: string | null
          id: string
          profile_id: string
          quality_scores: Json | null
          s3_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          face_id?: string | null
          id?: string
          profile_id: string
          quality_scores?: Json | null
          s3_key: string
          user_id: string
        }
        Update: {
          created_at?: string
          face_id?: string | null
          id?: string
          profile_id?: string
          quality_scores?: Json | null
          s3_key?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protected_face_references_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "protected_face_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      protected_faces: {
        Row: {
          asset_id: string | null
          bounding_box: Json | null
          collection_id: string
          confidence: number | null
          created_at: string
          discovered_account_id: string | null
          external_image_id: string | null
          face_id: string
          id: string
          image_id: string | null
          label: string | null
          last_verified_at: string | null
          linked_reference_face_id: string | null
          platform: string | null
          s3_bucket: string
          s3_key: string
          source: string | null
          source_url: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_id?: string | null
          bounding_box?: Json | null
          collection_id: string
          confidence?: number | null
          created_at?: string
          discovered_account_id?: string | null
          external_image_id?: string | null
          face_id: string
          id?: string
          image_id?: string | null
          label?: string | null
          last_verified_at?: string | null
          linked_reference_face_id?: string | null
          platform?: string | null
          s3_bucket: string
          s3_key: string
          source?: string | null
          source_url?: string | null
          status?: string
          user_id: string
        }
        Update: {
          asset_id?: string | null
          bounding_box?: Json | null
          collection_id?: string
          confidence?: number | null
          created_at?: string
          discovered_account_id?: string | null
          external_image_id?: string | null
          face_id?: string
          id?: string
          image_id?: string | null
          label?: string | null
          last_verified_at?: string | null
          linked_reference_face_id?: string | null
          platform?: string | null
          s3_bucket?: string
          s3_key?: string
          source?: string | null
          source_url?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protected_faces_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protected_faces_discovered_account_id_fkey"
            columns: ["discovered_account_id"]
            isOneToOne: false
            referencedRelation: "discovered_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protected_faces_linked_reference_face_id_fkey"
            columns: ["linked_reference_face_id"]
            isOneToOne: false
            referencedRelation: "deepfake_reference_faces"
            referencedColumns: ["id"]
          },
        ]
      }
      protection_findings_seen: {
        Row: {
          blocking_reason: string | null
          canonical_url: string
          case_id: string | null
          dedupe_key: string
          enforcement_status: string | null
          evidence_json: NonNullable<Json>
          first_seen_at: string
          id: string
          last_seen_at: string
          target_id: string | null
          times_seen: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocking_reason?: string | null
          canonical_url: string
          case_id?: string | null
          dedupe_key: string
          enforcement_status?: string | null
          evidence_json?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          target_id?: string | null
          times_seen?: number
          user_id: string
        }
        Update: {
          blocking_reason?: string | null
          canonical_url?: string
          case_id?: string | null
          dedupe_key?: string
          enforcement_status?: string | null
          evidence_json?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          target_id?: string | null
          times_seen?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protection_findings_seen_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "protection_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      protection_profile_aliases: {
        Row: {
          active: boolean
          alias: string
          alias_type: string | null
          created_at: string
          id: string
          language: string | null
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          alias: string
          alias_type?: string | null
          created_at?: string
          id?: string
          language?: string | null
          profile_id: string
        }
        Update: {
          active?: boolean
          alias?: string
          alias_type?: string | null
          created_at?: string
          id?: string
          language?: string | null
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protection_profile_aliases_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "protection_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      protection_profiles: {
        Row: {
          activated_at: string | null
          authorization_id: string | null
          authorization_level: string | null
          auto_scan_enabled: boolean
          built_at: string
          client_id: string | null
          continuous_monitoring_enabled_at: string | null
          country: string | null
          created_at: string
          default_cadence_minutes: number
          display_name: string | null
          id: string
          last_sweep_at: string | null
          official_socials: Json | null
          official_website: string | null
          onboarding_completed_at: string | null
          paused: boolean
          profession_category: string | null
          protection_activated_at: string | null
          protection_status: string | null
          source_onboarding_version: string | null
          status: string
          updated_at: string
          user_id: string
          verified_name: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          authorization_id?: string | null
          authorization_level?: string | null
          auto_scan_enabled?: boolean
          built_at?: string
          client_id?: string | null
          continuous_monitoring_enabled_at?: string | null
          country?: string | null
          created_at?: string
          default_cadence_minutes?: number
          display_name?: string | null
          id?: string
          last_sweep_at?: string | null
          official_socials?: Json | null
          official_website?: string | null
          onboarding_completed_at?: string | null
          paused?: boolean
          profession_category?: string | null
          protection_activated_at?: string | null
          protection_status?: string | null
          source_onboarding_version?: string | null
          status?: string
          updated_at?: string
          user_id: string
          verified_name?: string | null
        }
        Update: {
          activated_at?: string | null
          authorization_id?: string | null
          authorization_level?: string | null
          auto_scan_enabled?: boolean
          built_at?: string
          client_id?: string | null
          continuous_monitoring_enabled_at?: string | null
          country?: string | null
          created_at?: string
          default_cadence_minutes?: number
          display_name?: string | null
          id?: string
          last_sweep_at?: string | null
          official_socials?: Json | null
          official_website?: string | null
          onboarding_completed_at?: string | null
          paused?: boolean
          profession_category?: string | null
          protection_activated_at?: string | null
          protection_status?: string | null
          source_onboarding_version?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          verified_name?: string | null
        }
        Relationships: []
      }
      protection_runs: {
        Row: {
          completed_at: string | null
          error: string | null
          id: string
          started_at: string
          stats: NonNullable<Json>
          status: string
          target_id: string | null
          trigger: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          error?: string | null
          id?: string
          started_at?: string
          stats?: NonNullable<Json>
          status?: string
          target_id?: string | null
          trigger?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          error?: string | null
          id?: string
          started_at?: string
          stats?: NonNullable<Json>
          status?: string
          target_id?: string | null
          trigger?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "protection_runs_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "protection_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      protection_targets: {
        Row: {
          active: boolean
          authorization_id: string | null
          cadence_minutes: number
          consecutive_failures: number
          created_at: string
          enforcement_case_created_at: string | null
          evidence_captured_at: string | null
          id: string
          initial_scan_completed_at: string | null
          initial_scan_queued_at: string | null
          initial_scan_ref: string | null
          initial_scan_started_at: string | null
          label: string
          last_run_at: string | null
          last_run_error: string | null
          last_run_status: string | null
          next_run_at: string
          target_kind: string
          target_ref: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          authorization_id?: string | null
          cadence_minutes?: number
          consecutive_failures?: number
          created_at?: string
          enforcement_case_created_at?: string | null
          evidence_captured_at?: string | null
          id?: string
          initial_scan_completed_at?: string | null
          initial_scan_queued_at?: string | null
          initial_scan_ref?: string | null
          initial_scan_started_at?: string | null
          label: string
          last_run_at?: string | null
          last_run_error?: string | null
          last_run_status?: string | null
          next_run_at?: string
          target_kind: string
          target_ref?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          authorization_id?: string | null
          cadence_minutes?: number
          consecutive_failures?: number
          created_at?: string
          enforcement_case_created_at?: string | null
          evidence_captured_at?: string | null
          id?: string
          initial_scan_completed_at?: string | null
          initial_scan_queued_at?: string | null
          initial_scan_ref?: string | null
          initial_scan_started_at?: string | null
          label?: string
          last_run_at?: string | null
          last_run_error?: string | null
          last_run_status?: string | null
          next_run_at?: string
          target_kind?: string
          target_ref?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      provider_health_checks: {
        Row: {
          checked_by: string | null
          created_at: string
          diagnostic: Json | null
          error_message: string | null
          id: string
          latency_ms: number | null
          mode: string
          provider: string
          status: string
        }
        ComputedFields: never
        Insert: {
          checked_by?: string | null
          created_at?: string
          diagnostic?: Json | null
          error_message?: string | null
          id?: string
          latency_ms?: number | null
          mode: string
          provider: string
          status: string
        }
        Update: {
          checked_by?: string | null
          created_at?: string
          diagnostic?: Json | null
          error_message?: string | null
          id?: string
          latency_ms?: number | null
          mode?: string
          provider?: string
          status?: string
        }
        Relationships: []
      }
      quota_usage: {
        Row: {
          analyses_count: number
          api_calls_count: number
          cost_cents: number
          created_at: string
          id: string
          storage_bytes: number
          updated_at: string
          usage_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analyses_count?: number
          api_calls_count?: number
          cost_cents?: number
          created_at?: string
          id?: string
          storage_bytes?: number
          updated_at?: string
          usage_date?: string
          user_id: string
        }
        Update: {
          analyses_count?: number
          api_calls_count?: number
          cost_cents?: number
          created_at?: string
          id?: string
          storage_bytes?: number
          updated_at?: string
          usage_date?: string
          user_id?: string
        }
        Relationships: []
      }
      rekognition_collections: {
        Row: {
          collection_id: string
          created_at: string
          face_count: number
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id: string
          created_at?: string
          face_count?: number
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          collection_id?: string
          created_at?: string
          face_count?: number
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      release_monitor_runs: {
        Row: {
          candidates_found: number
          completed_at: string | null
          created_at: string
          error_summary: string | null
          id: string
          incidents_created: number
          pre_release_findings: number
          providers_attempted: number
          providers_failed: number
          providers_succeeded: number
          release_protection_id: string
          scan_id: string | null
          scheduled_for: string
          started_at: string | null
          stats: NonNullable<Json>
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          candidates_found?: number
          completed_at?: string | null
          created_at?: string
          error_summary?: string | null
          id?: string
          incidents_created?: number
          pre_release_findings?: number
          providers_attempted?: number
          providers_failed?: number
          providers_succeeded?: number
          release_protection_id: string
          scan_id?: string | null
          scheduled_for: string
          started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          user_id: string
        }
        Update: {
          candidates_found?: number
          completed_at?: string | null
          created_at?: string
          error_summary?: string | null
          id?: string
          incidents_created?: number
          pre_release_findings?: number
          providers_attempted?: number
          providers_failed?: number
          providers_succeeded?: number
          release_protection_id?: string
          scan_id?: string | null
          scheduled_for?: string
          started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "release_monitor_runs_release_protection_id_fkey"
            columns: ["release_protection_id"]
            isOneToOne: false
            referencedRelation: "copyright_release_protection"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "release_monitor_runs_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "copyright_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      release_protection_incidents: {
        Row: {
          created_at: string
          evidence: NonNullable<Json>
          first_seen_at: string
          id: string
          incident_type: string
          last_seen_at: string
          recurrence_count: number
          release_protection_id: string
          release_timing: string | null
          risk_level: string
          source_kind: string
          source_url: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          incident_type: string
          last_seen_at?: string
          recurrence_count?: number
          release_protection_id: string
          release_timing?: string | null
          risk_level?: string
          source_kind?: string
          source_url: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          evidence?: NonNullable<Json>
          first_seen_at?: string
          id?: string
          incident_type?: string
          last_seen_at?: string
          recurrence_count?: number
          release_protection_id?: string
          release_timing?: string | null
          risk_level?: string
          source_kind?: string
          source_url?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "release_protection_incidents_release_protection_id_fkey"
            columns: ["release_protection_id"]
            isOneToOne: false
            referencedRelation: "copyright_release_protection"
            referencedColumns: ["id"]
          },
        ]
      }
      removal_order_events: {
        Row: {
          actor: string | null
          created_at: string
          customer_visible: boolean
          detail: string | null
          event_type: string
          id: string
          new_value: string | null
          old_value: string | null
          order_id: string
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          created_at?: string
          customer_visible?: boolean
          detail?: string | null
          event_type: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          order_id: string
        }
        Update: {
          actor?: string | null
          created_at?: string
          customer_visible?: boolean
          detail?: string | null
          event_type?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "removal_order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "removal_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      removal_orders: {
        Row: {
          affects: string
          assessment_summary: string | null
          case_id: string
          case_status: string
          content_type: string | null
          country: string
          created_at: string
          currency: string
          customer_message: string | null
          email: string
          evidence: NonNullable<Json>
          explanation: string
          fee_amount: number
          full_name: string
          id: string
          info_request: Json | null
          internal_notes: string | null
          invoice_ref: string | null
          issue: string
          outcome_explanation: string | null
          page_title: string | null
          paid_at: string | null
          payment_method: string | null
          payment_ref: string | null
          payment_status: string
          phone: string
          platform: string | null
          potential_category: string | null
          publisher: string | null
          recommended_route: string | null
          removal_verification: Json | null
          staff_attention: boolean
          status_changed_at: string | null
          status_changed_by: string | null
          status_note: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          affects: string
          assessment_summary?: string | null
          case_id: string
          case_status?: string
          content_type?: string | null
          country: string
          created_at?: string
          currency?: string
          customer_message?: string | null
          email: string
          evidence?: NonNullable<Json>
          explanation: string
          fee_amount?: number
          full_name: string
          id?: string
          info_request?: Json | null
          internal_notes?: string | null
          invoice_ref?: string | null
          issue: string
          outcome_explanation?: string | null
          page_title?: string | null
          paid_at?: string | null
          payment_method?: string | null
          payment_ref?: string | null
          payment_status?: string
          phone: string
          platform?: string | null
          potential_category?: string | null
          publisher?: string | null
          recommended_route?: string | null
          removal_verification?: Json | null
          staff_attention?: boolean
          status_changed_at?: string | null
          status_changed_by?: string | null
          status_note?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          affects?: string
          assessment_summary?: string | null
          case_id?: string
          case_status?: string
          content_type?: string | null
          country?: string
          created_at?: string
          currency?: string
          customer_message?: string | null
          email?: string
          evidence?: NonNullable<Json>
          explanation?: string
          fee_amount?: number
          full_name?: string
          id?: string
          info_request?: Json | null
          internal_notes?: string | null
          invoice_ref?: string | null
          issue?: string
          outcome_explanation?: string | null
          page_title?: string | null
          paid_at?: string | null
          payment_method?: string | null
          payment_ref?: string | null
          payment_status?: string
          phone?: string
          platform?: string | null
          potential_category?: string | null
          publisher?: string | null
          recommended_route?: string | null
          removal_verification?: Json | null
          staff_attention?: boolean
          status_changed_at?: string | null
          status_changed_by?: string | null
          status_note?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      scan_ai_analysis_cache: {
        Row: {
          created_at: string
          evidence_hash: string
          verdict: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_hash: string
          verdict: NonNullable<Json>
        }
        Update: {
          created_at?: string
          evidence_hash?: string
          verdict?: NonNullable<Json>
        }
        Relationships: []
      }
      scan_hits: {
        Row: {
          author: string | null
          author_handle: string | null
          canonical_url: string | null
          classification_tier: string | null
          country: string | null
          created_at: string
          description: string | null
          detected_at: string
          engagement: number | null
          evidence_classification: Json | null
          evidence_refs: NonNullable<Json>
          external_id: string | null
          first_seen_at: string
          growth_pct: number | null
          hidden_at: string | null
          hidden_by_user_id: string | null
          hidden_reason: string | null
          id: string
          is_new_since_last_scan: boolean
          language: string | null
          last_seen_at: string
          metrics: NonNullable<Json>
          narrative_claim: string | null
          organisation_id: string | null
          permalink: string | null
          previous_scan_id: string | null
          previous_scan_seen: boolean
          protection_profile_id: string | null
          published_at: string | null
          purge_after: string | null
          reach: number | null
          retention_class: string
          risk_evidence_found: boolean
          risk_score: number | null
          risk_type: string | null
          scan_id: string
          severity: string | null
          source: string
          source_metadata: NonNullable<Json>
          source_type: string | null
          tags: string[]
          threat_score: number | null
          thumbnail_url: string | null
          times_detected: number
          title: string | null
          updated_at: string
          user_id: string
          velocity: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          author_handle?: string | null
          canonical_url?: string | null
          classification_tier?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          detected_at?: string
          engagement?: number | null
          evidence_classification?: Json | null
          evidence_refs?: NonNullable<Json>
          external_id?: string | null
          first_seen_at?: string
          growth_pct?: number | null
          hidden_at?: string | null
          hidden_by_user_id?: string | null
          hidden_reason?: string | null
          id?: string
          is_new_since_last_scan?: boolean
          language?: string | null
          last_seen_at?: string
          metrics?: NonNullable<Json>
          narrative_claim?: string | null
          organisation_id?: string | null
          permalink?: string | null
          previous_scan_id?: string | null
          previous_scan_seen?: boolean
          protection_profile_id?: string | null
          published_at?: string | null
          purge_after?: string | null
          reach?: number | null
          retention_class?: string
          risk_evidence_found?: boolean
          risk_score?: number | null
          risk_type?: string | null
          scan_id: string
          severity?: string | null
          source: string
          source_metadata?: NonNullable<Json>
          source_type?: string | null
          tags?: string[]
          threat_score?: number | null
          thumbnail_url?: string | null
          times_detected?: number
          title?: string | null
          updated_at?: string
          user_id: string
          velocity?: string | null
        }
        Update: {
          author?: string | null
          author_handle?: string | null
          canonical_url?: string | null
          classification_tier?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          detected_at?: string
          engagement?: number | null
          evidence_classification?: Json | null
          evidence_refs?: NonNullable<Json>
          external_id?: string | null
          first_seen_at?: string
          growth_pct?: number | null
          hidden_at?: string | null
          hidden_by_user_id?: string | null
          hidden_reason?: string | null
          id?: string
          is_new_since_last_scan?: boolean
          language?: string | null
          last_seen_at?: string
          metrics?: NonNullable<Json>
          narrative_claim?: string | null
          organisation_id?: string | null
          permalink?: string | null
          previous_scan_id?: string | null
          previous_scan_seen?: boolean
          protection_profile_id?: string | null
          published_at?: string | null
          purge_after?: string | null
          reach?: number | null
          retention_class?: string
          risk_evidence_found?: boolean
          risk_score?: number | null
          risk_type?: string | null
          scan_id?: string
          severity?: string | null
          source?: string
          source_metadata?: NonNullable<Json>
          source_type?: string | null
          tags?: string[]
          threat_score?: number | null
          thumbnail_url?: string | null
          times_detected?: number
          title?: string | null
          updated_at?: string
          user_id?: string
          velocity?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scan_hits_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "scans"
            referencedColumns: ["id"]
          },
        ]
      }
      scan_module_enrollments: {
        Row: {
          blocked_reason: string | null
          cadence_minutes: number
          candidates_found: number
          created_at: string
          current_run_id: string | null
          current_status: string
          eligible: boolean
          enabled: boolean
          id: string
          last_scan_at: string | null
          last_success_at: string | null
          module_key: string
          next_scan_at: string | null
          profile_id: string
          provider_failures: number
          retry_count: number
          updated_at: string
          user_id: string
          verified_findings: number
        }
        ComputedFields: never
        Insert: {
          blocked_reason?: string | null
          cadence_minutes?: number
          candidates_found?: number
          created_at?: string
          current_run_id?: string | null
          current_status?: string
          eligible?: boolean
          enabled?: boolean
          id?: string
          last_scan_at?: string | null
          last_success_at?: string | null
          module_key: string
          next_scan_at?: string | null
          profile_id: string
          provider_failures?: number
          retry_count?: number
          updated_at?: string
          user_id: string
          verified_findings?: number
        }
        Update: {
          blocked_reason?: string | null
          cadence_minutes?: number
          candidates_found?: number
          created_at?: string
          current_run_id?: string | null
          current_status?: string
          eligible?: boolean
          enabled?: boolean
          id?: string
          last_scan_at?: string | null
          last_success_at?: string | null
          module_key?: string
          next_scan_at?: string | null
          profile_id?: string
          provider_failures?: number
          retry_count?: number
          updated_at?: string
          user_id?: string
          verified_findings?: number
        }
        Relationships: [
          {
            foreignKeyName: "scan_module_enrollments_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "protection_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      scans: {
        Row: {
          completed_at: string | null
          created_at: string
          duplicate_hits_removed: number
          error: string | null
          id: string
          name: string | null
          new_hits: number
          organisation_id: string | null
          params: NonNullable<Json>
          period: string | null
          period_end: string | null
          period_start: string | null
          protection_profile_id: string | null
          query: string | null
          sources: string[]
          started_at: string | null
          status: string
          total_hits: number
          unique_hits: number
          updated_at: string
          updated_hits: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          duplicate_hits_removed?: number
          error?: string | null
          id?: string
          name?: string | null
          new_hits?: number
          organisation_id?: string | null
          params?: NonNullable<Json>
          period?: string | null
          period_end?: string | null
          period_start?: string | null
          protection_profile_id?: string | null
          query?: string | null
          sources?: string[]
          started_at?: string | null
          status?: string
          total_hits?: number
          unique_hits?: number
          updated_at?: string
          updated_hits?: number
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          duplicate_hits_removed?: number
          error?: string | null
          id?: string
          name?: string | null
          new_hits?: number
          organisation_id?: string | null
          params?: NonNullable<Json>
          period?: string | null
          period_end?: string | null
          period_start?: string | null
          protection_profile_id?: string | null
          query?: string | null
          sources?: string[]
          started_at?: string | null
          status?: string
          total_hits?: number
          unique_hits?: number
          updated_at?: string
          updated_hits?: number
          user_id?: string
        }
        Relationships: []
      }
      signup_invite_attempts: {
        Row: {
          actor_key: string
          created_at: string
          email: string | null
          id: string
          succeeded: boolean
        }
        ComputedFields: never
        Insert: {
          actor_key: string
          created_at?: string
          email?: string | null
          id?: string
          succeeded?: boolean
        }
        Update: {
          actor_key?: string
          created_at?: string
          email?: string | null
          id?: string
          succeeded?: boolean
        }
        Relationships: []
      }
      signup_invite_redemptions: {
        Row: {
          created_at: string
          email: string
          id: string
          invite_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          invite_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          invite_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "signup_invite_redemptions_invite_id_fkey"
            columns: ["invite_id"]
            isOneToOne: false
            referencedRelation: "signup_invites"
            referencedColumns: ["id"]
          },
        ]
      }
      signup_invites: {
        Row: {
          account_type: string | null
          assigned_email: string | null
          code_hash: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          label: string | null
          last_used_at: string | null
          max_uses: number
          status: string
          use_count: number
        }
        ComputedFields: never
        Insert: {
          account_type?: string | null
          assigned_email?: string | null
          code_hash: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label?: string | null
          last_used_at?: string | null
          max_uses?: number
          status?: string
          use_count?: number
        }
        Update: {
          account_type?: string | null
          assigned_email?: string | null
          code_hash?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label?: string | null
          last_used_at?: string | null
          max_uses?: number
          status?: string
          use_count?: number
        }
        Relationships: []
      }
      social_accounts: {
        Row: {
          connected_at: string | null
          created_at: string
          handle: string | null
          id: string
          last_sync_at: string | null
          mode: string
          notes: NonNullable<Json>
          platform: string
          platform_user_id: string | null
          profile_url: string
          sync_cursor: string | null
          token_ref: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connected_at?: string | null
          created_at?: string
          handle?: string | null
          id?: string
          last_sync_at?: string | null
          mode?: string
          notes?: NonNullable<Json>
          platform?: string
          platform_user_id?: string | null
          profile_url: string
          sync_cursor?: string | null
          token_ref?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          connected_at?: string | null
          created_at?: string
          handle?: string | null
          id?: string
          last_sync_at?: string | null
          mode?: string
          notes?: NonNullable<Json>
          platform?: string
          platform_user_id?: string | null
          profile_url?: string
          sync_cursor?: string | null
          token_ref?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      speaker_segments: {
        Row: {
          confidence: number | null
          created_at: string
          end_seconds: number
          id: string
          job_id: string
          speaker_tag: string
          start_seconds: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string
          end_seconds: number
          id?: string
          job_id: string
          speaker_tag: string
          start_seconds: number
          user_id: string
        }
        Update: {
          confidence?: number | null
          created_at?: string
          end_seconds?: number
          id?: string
          job_id?: string
          speaker_tag?: string
          start_seconds?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "speaker_segments_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      timestamp_findings: {
        Row: {
          cluster_id: string | null
          confidence: number | null
          contributing_signals: Json | null
          created_at: string
          description: string | null
          detection_reason: string | null
          end_seconds: number | null
          evidence_frame_id: string | null
          evidence_source: string | null
          extracted_claim_id: string | null
          fact_check_status: string | null
          finding_type: string
          human_review_status: string
          id: string
          job_id: string
          model_version: string | null
          original_language: string | null
          review_status: string
          reviewed_at: string | null
          reviewer_id: string | null
          reviewer_notes: string | null
          severity: string
          speaker: string | null
          start_seconds: number
          timestamp_source: string
          title: string
          transcript_excerpt: string | null
          transcript_segment_id: string | null
          translation: string | null
          updated_at: string
          user_id: string
          video_annotation_id: string | null
          visual_detection_id: string | null
          youtube_deep_link: string | null
        }
        ComputedFields: never
        Insert: {
          cluster_id?: string | null
          confidence?: number | null
          contributing_signals?: Json | null
          created_at?: string
          description?: string | null
          detection_reason?: string | null
          end_seconds?: number | null
          evidence_frame_id?: string | null
          evidence_source?: string | null
          extracted_claim_id?: string | null
          fact_check_status?: string | null
          finding_type: string
          human_review_status?: string
          id?: string
          job_id: string
          model_version?: string | null
          original_language?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_notes?: string | null
          severity: string
          speaker?: string | null
          start_seconds: number
          timestamp_source?: string
          title: string
          transcript_excerpt?: string | null
          transcript_segment_id?: string | null
          translation?: string | null
          updated_at?: string
          user_id: string
          video_annotation_id?: string | null
          visual_detection_id?: string | null
          youtube_deep_link?: string | null
        }
        Update: {
          cluster_id?: string | null
          confidence?: number | null
          contributing_signals?: Json | null
          created_at?: string
          description?: string | null
          detection_reason?: string | null
          end_seconds?: number | null
          evidence_frame_id?: string | null
          evidence_source?: string | null
          extracted_claim_id?: string | null
          fact_check_status?: string | null
          finding_type?: string
          human_review_status?: string
          id?: string
          job_id?: string
          model_version?: string | null
          original_language?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          reviewer_notes?: string | null
          severity?: string
          speaker?: string | null
          start_seconds?: number
          timestamp_source?: string
          title?: string
          transcript_excerpt?: string | null
          transcript_segment_id?: string | null
          translation?: string | null
          updated_at?: string
          user_id?: string
          video_annotation_id?: string | null
          visual_detection_id?: string | null
          youtube_deep_link?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "timestamp_findings_cluster_id_fkey"
            columns: ["cluster_id"]
            isOneToOne: false
            referencedRelation: "narrative_clusters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "timestamp_findings_evidence_frame_id_fkey"
            columns: ["evidence_frame_id"]
            isOneToOne: false
            referencedRelation: "evidence_frames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "timestamp_findings_extracted_claim_id_fkey"
            columns: ["extracted_claim_id"]
            isOneToOne: false
            referencedRelation: "extracted_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "timestamp_findings_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "timestamp_findings_transcript_segment_id_fkey"
            columns: ["transcript_segment_id"]
            isOneToOne: false
            referencedRelation: "transcript_segments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "timestamp_findings_video_annotation_id_fkey"
            columns: ["video_annotation_id"]
            isOneToOne: false
            referencedRelation: "video_annotations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "timestamp_findings_visual_detection_id_fkey"
            columns: ["visual_detection_id"]
            isOneToOne: false
            referencedRelation: "visual_detections"
            referencedColumns: ["id"]
          },
        ]
      }
      transcript_segments: {
        Row: {
          confidence: number | null
          copyright_relevance: number | null
          created_at: string
          detected_claims: NonNullable<Json>
          end_seconds: number
          fact_check_status: string | null
          id: string
          job_id: string
          language_code: string | null
          mentioned_entities: NonNullable<Json>
          original_text: string
          reputation_impact: number | null
          segment_index: number
          sentiment: string | null
          speaker_tag: string | null
          start_seconds: number
          threat_category: string | null
          transcription_job_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          copyright_relevance?: number | null
          created_at?: string
          detected_claims?: NonNullable<Json>
          end_seconds: number
          fact_check_status?: string | null
          id?: string
          job_id: string
          language_code?: string | null
          mentioned_entities?: NonNullable<Json>
          original_text: string
          reputation_impact?: number | null
          segment_index: number
          sentiment?: string | null
          speaker_tag?: string | null
          start_seconds: number
          threat_category?: string | null
          transcription_job_id?: string | null
          user_id: string
        }
        Update: {
          confidence?: number | null
          copyright_relevance?: number | null
          created_at?: string
          detected_claims?: NonNullable<Json>
          end_seconds?: number
          fact_check_status?: string | null
          id?: string
          job_id?: string
          language_code?: string | null
          mentioned_entities?: NonNullable<Json>
          original_text?: string
          reputation_impact?: number | null
          segment_index?: number
          sentiment?: string | null
          speaker_tag?: string | null
          start_seconds?: number
          threat_category?: string | null
          transcription_job_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transcript_segments_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transcript_segments_transcription_job_id_fkey"
            columns: ["transcription_job_id"]
            isOneToOne: false
            referencedRelation: "transcription_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      transcription_jobs: {
        Row: {
          audio_uri: string | null
          created_at: string
          duration_seconds: number | null
          error: string | null
          id: string
          job_id: string
          language_code: string | null
          operation_name: string | null
          provider: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audio_uri?: string | null
          created_at?: string
          duration_seconds?: number | null
          error?: string | null
          id?: string
          job_id: string
          language_code?: string | null
          operation_name?: string | null
          provider: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          audio_uri?: string | null
          created_at?: string
          duration_seconds?: number | null
          error?: string | null
          id?: string
          job_id?: string
          language_code?: string | null
          operation_name?: string | null
          provider?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transcription_jobs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      translations: {
        Row: {
          confidence: number | null
          created_at: string
          detected_language: string | null
          id: string
          job_id: string | null
          original_text: string
          provider: string
          requires_review: boolean
          source_ref: string | null
          source_type: string
          target_language: string
          translated_text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string
          detected_language?: string | null
          id?: string
          job_id?: string | null
          original_text: string
          provider: string
          requires_review?: boolean
          source_ref?: string | null
          source_type: string
          target_language: string
          translated_text: string
          user_id: string
        }
        Update: {
          confidence?: number | null
          created_at?: string
          detected_language?: string | null
          id?: string
          job_id?: string | null
          original_text?: string
          provider?: string
          requires_review?: boolean
          source_ref?: string | null
          source_type?: string
          target_language?: string
          translated_text?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "translations_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verification_certificates: {
        Row: {
          account_type: string | null
          authorization_id: string
          certificate_number: string
          expires_at: string | null
          id: string
          issued_at: string
          public_slug: string
          s3_key: string | null
          score: number
          sha256: string | null
          snapshot: Json | null
          status: string
          user_id: string
          verification_badge: string | null
          verification_method: string | null
        }
        ComputedFields: never
        Insert: {
          account_type?: string | null
          authorization_id: string
          certificate_number: string
          expires_at?: string | null
          id?: string
          issued_at?: string
          public_slug: string
          s3_key?: string | null
          score: number
          sha256?: string | null
          snapshot?: Json | null
          status?: string
          user_id: string
          verification_badge?: string | null
          verification_method?: string | null
        }
        Update: {
          account_type?: string | null
          authorization_id?: string
          certificate_number?: string
          expires_at?: string | null
          id?: string
          issued_at?: string
          public_slug?: string
          s3_key?: string | null
          score?: number
          sha256?: string | null
          snapshot?: Json | null
          status?: string
          user_id?: string
          verification_badge?: string | null
          verification_method?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "verification_certificates_authorization_id_fkey"
            columns: ["authorization_id"]
            isOneToOne: false
            referencedRelation: "client_authorizations"
            referencedColumns: ["id"]
          },
        ]
      }
      video_analysis_jobs: {
        Row: {
          analysis_state: string
          audio_analysis_authorised: boolean
          audio_state: string
          caption_language: string | null
          caption_source: string | null
          captions_state: string
          completed_at: string | null
          coverage_pct: number | null
          created_at: string
          error: string | null
          finding_count: number
          id: string
          organisation_id: string | null
          platform: string
          scan_hit_id: string | null
          scan_id: string | null
          started_at: string | null
          transcript_segment_count: number
          updated_at: string
          user_id: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_state?: string
          audio_analysis_authorised?: boolean
          audio_state?: string
          caption_language?: string | null
          caption_source?: string | null
          captions_state?: string
          completed_at?: string | null
          coverage_pct?: number | null
          created_at?: string
          error?: string | null
          finding_count?: number
          id?: string
          organisation_id?: string | null
          platform?: string
          scan_hit_id?: string | null
          scan_id?: string | null
          started_at?: string | null
          transcript_segment_count?: number
          updated_at?: string
          user_id: string
          video_id: string
        }
        Update: {
          analysis_state?: string
          audio_analysis_authorised?: boolean
          audio_state?: string
          caption_language?: string | null
          caption_source?: string | null
          captions_state?: string
          completed_at?: string | null
          coverage_pct?: number | null
          created_at?: string
          error?: string | null
          finding_count?: number
          id?: string
          organisation_id?: string | null
          platform?: string
          scan_hit_id?: string | null
          scan_id?: string | null
          started_at?: string | null
          transcript_segment_count?: number
          updated_at?: string
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_analysis_jobs_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_analysis_jobs_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "scans"
            referencedColumns: ["id"]
          },
        ]
      }
      video_annotations: {
        Row: {
          annotation_type: string
          bounding_box: Json | null
          confidence: number | null
          created_at: string
          end_seconds: number | null
          evidence_frame_id: string | null
          id: string
          job_id: string
          label: string | null
          protected_asset_id: string | null
          raw: Json | null
          requires_review: boolean
          severity: string | null
          shot_number: number | null
          start_seconds: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annotation_type: string
          bounding_box?: Json | null
          confidence?: number | null
          created_at?: string
          end_seconds?: number | null
          evidence_frame_id?: string | null
          id?: string
          job_id: string
          label?: string | null
          protected_asset_id?: string | null
          raw?: Json | null
          requires_review?: boolean
          severity?: string | null
          shot_number?: number | null
          start_seconds?: number | null
          user_id: string
        }
        Update: {
          annotation_type?: string
          bounding_box?: Json | null
          confidence?: number | null
          created_at?: string
          end_seconds?: number | null
          evidence_frame_id?: string | null
          id?: string
          job_id?: string
          label?: string | null
          protected_asset_id?: string | null
          raw?: Json | null
          requires_review?: boolean
          severity?: string | null
          shot_number?: number | null
          start_seconds?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_annotations_evidence_frame_id_fkey"
            columns: ["evidence_frame_id"]
            isOneToOne: false
            referencedRelation: "evidence_frames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_annotations_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_annotations_protected_asset_id_fkey"
            columns: ["protected_asset_id"]
            isOneToOne: false
            referencedRelation: "protected_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      video_creator_profiles: {
        Row: {
          channel_created_at: string | null
          channel_handle: string | null
          channel_id: string
          channel_name: string | null
          channel_url: string | null
          country: string | null
          created_at: string
          credibility_score: number | null
          critical_findings_count: number
          description: string | null
          estimated_total_reach: number | null
          findings_count: number
          first_detected_at: string | null
          id: string
          influence_score: number | null
          latest_detected_at: string | null
          monitoring_enabled: boolean
          organisation_id: string | null
          platform: string
          profile_image_url: string | null
          protection_profile_id: string | null
          raw: NonNullable<Json>
          repeated_allegation_count: number
          subscriber_count: number | null
          threat_amplification_score: number | null
          total_view_count: number | null
          updated_at: string
          user_id: string
          video_count: number | null
        }
        ComputedFields: never
        Insert: {
          channel_created_at?: string | null
          channel_handle?: string | null
          channel_id: string
          channel_name?: string | null
          channel_url?: string | null
          country?: string | null
          created_at?: string
          credibility_score?: number | null
          critical_findings_count?: number
          description?: string | null
          estimated_total_reach?: number | null
          findings_count?: number
          first_detected_at?: string | null
          id?: string
          influence_score?: number | null
          latest_detected_at?: string | null
          monitoring_enabled?: boolean
          organisation_id?: string | null
          platform?: string
          profile_image_url?: string | null
          protection_profile_id?: string | null
          raw?: NonNullable<Json>
          repeated_allegation_count?: number
          subscriber_count?: number | null
          threat_amplification_score?: number | null
          total_view_count?: number | null
          updated_at?: string
          user_id: string
          video_count?: number | null
        }
        Update: {
          channel_created_at?: string | null
          channel_handle?: string | null
          channel_id?: string
          channel_name?: string | null
          channel_url?: string | null
          country?: string | null
          created_at?: string
          credibility_score?: number | null
          critical_findings_count?: number
          description?: string | null
          estimated_total_reach?: number | null
          findings_count?: number
          first_detected_at?: string | null
          id?: string
          influence_score?: number | null
          latest_detected_at?: string | null
          monitoring_enabled?: boolean
          organisation_id?: string | null
          platform?: string
          profile_image_url?: string | null
          protection_profile_id?: string | null
          raw?: NonNullable<Json>
          repeated_allegation_count?: number
          subscriber_count?: number | null
          threat_amplification_score?: number | null
          total_view_count?: number | null
          updated_at?: string
          user_id?: string
          video_count?: number | null
        }
        Relationships: []
      }
      video_creator_risk_history: {
        Row: {
          created_at: string
          creator_profile_id: string
          critical_findings_count: number
          dominant_risk_category: string | null
          estimated_total_reach: number | null
          findings_count: number
          id: string
          influence_score: number | null
          metrics: NonNullable<Json>
          reason: string | null
          snapshot_at: string
          threat_amplification_score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_profile_id: string
          critical_findings_count?: number
          dominant_risk_category?: string | null
          estimated_total_reach?: number | null
          findings_count?: number
          id?: string
          influence_score?: number | null
          metrics?: NonNullable<Json>
          reason?: string | null
          snapshot_at?: string
          threat_amplification_score?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          creator_profile_id?: string
          critical_findings_count?: number
          dominant_risk_category?: string | null
          estimated_total_reach?: number | null
          findings_count?: number
          id?: string
          influence_score?: number | null
          metrics?: NonNullable<Json>
          reason?: string | null
          snapshot_at?: string
          threat_amplification_score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_creator_risk_history_creator_profile_id_fkey"
            columns: ["creator_profile_id"]
            isOneToOne: false
            referencedRelation: "video_creator_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      video_timestamp_findings: {
        Row: {
          captured_at: string
          channel_id: string | null
          channel_name: string | null
          channel_url: string | null
          claim_summary: string | null
          confidence: number | null
          context_after: string | null
          context_before: string | null
          context_type: string
          created_at: string
          creator_profile_id: string | null
          end_seconds: number
          end_time_display: string | null
          evidence_source: string | null
          id: string
          matched_entity: string | null
          organisation_id: string | null
          original_language: string | null
          original_text: string
          platform: string
          protection_profile_id: string | null
          raw: NonNullable<Json>
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_notes: string | null
          risk_category: string | null
          scan_hit_id: string | null
          scan_id: string | null
          segment_id: string | null
          severity: string | null
          speaker_label: string | null
          speaker_stance: string | null
          start_seconds: number
          start_time_display: string | null
          translated_text: string | null
          translation_language: string | null
          updated_at: string
          user_id: string
          video_id: string
          video_url: string | null
          watch_exact_moment_url: string | null
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          channel_id?: string | null
          channel_name?: string | null
          channel_url?: string | null
          claim_summary?: string | null
          confidence?: number | null
          context_after?: string | null
          context_before?: string | null
          context_type?: string
          created_at?: string
          creator_profile_id?: string | null
          end_seconds: number
          end_time_display?: string | null
          evidence_source?: string | null
          id?: string
          matched_entity?: string | null
          organisation_id?: string | null
          original_language?: string | null
          original_text: string
          platform?: string
          protection_profile_id?: string | null
          raw?: NonNullable<Json>
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          risk_category?: string | null
          scan_hit_id?: string | null
          scan_id?: string | null
          segment_id?: string | null
          severity?: string | null
          speaker_label?: string | null
          speaker_stance?: string | null
          start_seconds: number
          start_time_display?: string | null
          translated_text?: string | null
          translation_language?: string | null
          updated_at?: string
          user_id: string
          video_id: string
          video_url?: string | null
          watch_exact_moment_url?: string | null
        }
        Update: {
          captured_at?: string
          channel_id?: string | null
          channel_name?: string | null
          channel_url?: string | null
          claim_summary?: string | null
          confidence?: number | null
          context_after?: string | null
          context_before?: string | null
          context_type?: string
          created_at?: string
          creator_profile_id?: string | null
          end_seconds?: number
          end_time_display?: string | null
          evidence_source?: string | null
          id?: string
          matched_entity?: string | null
          organisation_id?: string | null
          original_language?: string | null
          original_text?: string
          platform?: string
          protection_profile_id?: string | null
          raw?: NonNullable<Json>
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          risk_category?: string | null
          scan_hit_id?: string | null
          scan_id?: string | null
          segment_id?: string | null
          severity?: string | null
          speaker_label?: string | null
          speaker_stance?: string | null
          start_seconds?: number
          start_time_display?: string | null
          translated_text?: string | null
          translation_language?: string | null
          updated_at?: string
          user_id?: string
          video_id?: string
          video_url?: string | null
          watch_exact_moment_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "video_timestamp_findings_creator_profile_id_fkey"
            columns: ["creator_profile_id"]
            isOneToOne: false
            referencedRelation: "video_creator_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_timestamp_findings_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_timestamp_findings_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "scans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_timestamp_findings_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "video_transcript_segments"
            referencedColumns: ["id"]
          },
        ]
      }
      video_transcript_segments: {
        Row: {
          confidence: number | null
          coverage_pct: number | null
          created_at: string
          end_seconds: number
          id: string
          is_auto_generated: boolean | null
          language: string | null
          organisation_id: string | null
          platform: string
          scan_hit_id: string | null
          source: string
          speaker_label: string | null
          start_seconds: number
          text: string
          translated_text: string | null
          translation_language: string | null
          user_id: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          coverage_pct?: number | null
          created_at?: string
          end_seconds: number
          id?: string
          is_auto_generated?: boolean | null
          language?: string | null
          organisation_id?: string | null
          platform?: string
          scan_hit_id?: string | null
          source: string
          speaker_label?: string | null
          start_seconds: number
          text: string
          translated_text?: string | null
          translation_language?: string | null
          user_id: string
          video_id: string
        }
        Update: {
          confidence?: number | null
          coverage_pct?: number | null
          created_at?: string
          end_seconds?: number
          id?: string
          is_auto_generated?: boolean | null
          language?: string | null
          organisation_id?: string | null
          platform?: string
          scan_hit_id?: string | null
          source?: string
          speaker_label?: string | null
          start_seconds?: number
          text?: string
          translated_text?: string | null
          translation_language?: string | null
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_transcript_segments_scan_hit_id_fkey"
            columns: ["scan_hit_id"]
            isOneToOne: false
            referencedRelation: "scan_hits"
            referencedColumns: ["id"]
          },
        ]
      }
      visual_detections: {
        Row: {
          bounding_box: Json | null
          confidence: number | null
          created_at: string
          detection_type: string
          evidence_frame_id: string | null
          face_present: boolean | null
          id: string
          job_id: string
          label: string | null
          raw: Json | null
          safe_search: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bounding_box?: Json | null
          confidence?: number | null
          created_at?: string
          detection_type: string
          evidence_frame_id?: string | null
          face_present?: boolean | null
          id?: string
          job_id: string
          label?: string | null
          raw?: Json | null
          safe_search?: Json | null
          user_id: string
        }
        Update: {
          bounding_box?: Json | null
          confidence?: number | null
          created_at?: string
          detection_type?: string
          evidence_frame_id?: string | null
          face_present?: boolean | null
          id?: string
          job_id?: string
          label?: string | null
          raw?: Json | null
          safe_search?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visual_detections_evidence_frame_id_fkey"
            columns: ["evidence_frame_id"]
            isOneToOne: false
            referencedRelation: "evidence_frames"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visual_detections_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "multimedia_analysis_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      waitlist_signups: {
        Row: {
          admin_notes: string | null
          created_at: string
          email: string
          email_normalized: string
          enquiry_department: string | null
          full_name: string
          id: string
          invite_email_error: string | null
          invite_id: string | null
          invite_sent_at: string | null
          media_type: string | null
          message: string | null
          organization: string | null
          partnership_type: string | null
          persona: string
          phone: string
          phone_normalized: string
          platforms: string[] | null
          privacy_topic: string | null
          profile_name: string | null
          profile_type: string | null
          protection_service: string | null
          referrer: string | null
          relevant_url: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          role_title: string | null
          security_topic: string | null
          source: string | null
          source_cta: string | null
          source_page: string | null
          status: string
          updated_at: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          waitlist_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          email: string
          email_normalized: string
          enquiry_department?: string | null
          full_name: string
          id?: string
          invite_email_error?: string | null
          invite_id?: string | null
          invite_sent_at?: string | null
          media_type?: string | null
          message?: string | null
          organization?: string | null
          partnership_type?: string | null
          persona: string
          phone: string
          phone_normalized: string
          platforms?: string[] | null
          privacy_topic?: string | null
          profile_name?: string | null
          profile_type?: string | null
          protection_service?: string | null
          referrer?: string | null
          relevant_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          role_title?: string | null
          security_topic?: string | null
          source?: string | null
          source_cta?: string | null
          source_page?: string | null
          status?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          waitlist_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          email?: string
          email_normalized?: string
          enquiry_department?: string | null
          full_name?: string
          id?: string
          invite_email_error?: string | null
          invite_id?: string | null
          invite_sent_at?: string | null
          media_type?: string | null
          message?: string | null
          organization?: string | null
          partnership_type?: string | null
          persona?: string
          phone?: string
          phone_normalized?: string
          platforms?: string[] | null
          privacy_topic?: string | null
          profile_name?: string | null
          profile_type?: string | null
          protection_service?: string | null
          referrer?: string | null
          relevant_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          role_title?: string | null
          security_topic?: string | null
          source?: string | null
          source_cta?: string | null
          source_page?: string | null
          status?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          waitlist_id?: string
        }
        Relationships: []
      }
      web_scan_leads: {
        Row: {
          ai_content_type: string | null
          ai_evidence_basis: string | null
          ai_evidence_confidence: number | null
          ai_reasoning_summary: string | null
          ai_recommended_action: string | null
          ai_reputation_risk: string | null
          ai_subject_confidence: number | null
          canonical_url: string
          created_at: string
          exclusion_reason: string | null
          extractor: string | null
          failed_signals: string[]
          id: string
          identity_confidence: number
          identity_tier: string
          matched_signals: string[]
          page_excerpt: string | null
          platform: string | null
          query: string | null
          query_origin: string
          run_id: string
          severity: string | null
          source: string | null
          stage: string
          threat_score: number | null
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          ai_content_type?: string | null
          ai_evidence_basis?: string | null
          ai_evidence_confidence?: number | null
          ai_reasoning_summary?: string | null
          ai_recommended_action?: string | null
          ai_reputation_risk?: string | null
          ai_subject_confidence?: number | null
          canonical_url: string
          created_at?: string
          exclusion_reason?: string | null
          extractor?: string | null
          failed_signals?: string[]
          id?: string
          identity_confidence?: number
          identity_tier: string
          matched_signals?: string[]
          page_excerpt?: string | null
          platform?: string | null
          query?: string | null
          query_origin?: string
          run_id: string
          severity?: string | null
          source?: string | null
          stage: string
          threat_score?: number | null
          title?: string | null
          url: string
        }
        Update: {
          ai_content_type?: string | null
          ai_evidence_basis?: string | null
          ai_evidence_confidence?: number | null
          ai_reasoning_summary?: string | null
          ai_recommended_action?: string | null
          ai_reputation_risk?: string | null
          ai_subject_confidence?: number | null
          canonical_url?: string
          created_at?: string
          exclusion_reason?: string | null
          extractor?: string | null
          failed_signals?: string[]
          id?: string
          identity_confidence?: number
          identity_tier?: string
          matched_signals?: string[]
          page_excerpt?: string | null
          platform?: string | null
          query?: string | null
          query_origin?: string
          run_id?: string
          severity?: string | null
          source?: string | null
          stage?: string
          threat_score?: number | null
          title?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "web_scan_leads_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "web_scan_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      web_scan_runs: {
        Row: {
          ai_diagnostics: Json | null
          aliases: string[]
          created_at: string
          funnel: NonNullable<Json>
          id: string
          query: string
          sources: string[]
        }
        ComputedFields: never
        Insert: {
          ai_diagnostics?: Json | null
          aliases?: string[]
          created_at?: string
          funnel?: NonNullable<Json>
          id?: string
          query: string
          sources?: string[]
        }
        Update: {
          ai_diagnostics?: Json | null
          aliases?: string[]
          created_at?: string
          funnel?: NonNullable<Json>
          id?: string
          query?: string
          sources?: string[]
        }
        Relationships: []
      }
      youtube_removal_findings: {
        Row: {
          allegation_matched: boolean | null
          allegation_signals: string[] | null
          analysis: NonNullable<Json>
          assessment_reason: string | null
          channel_class: string
          channel_id: string | null
          channel_title: string | null
          channel_url: string | null
          comment_count: number | null
          content_types: string[]
          created_at: string
          description: string | null
          discovery_queries: string[]
          duration_seconds: number | null
          evidence_needed: string | null
          evidence_timestamps: NonNullable<Json>
          evidence_verified: boolean
          id: string
          is_official_news: boolean | null
          is_official_news_allegation: boolean | null
          is_unavailable: boolean
          like_count: number | null
          news_topic_tags: string[] | null
          potential_violation: string | null
          priority_score: number
          problematic_claim: string | null
          published_at: string | null
          recommended_action: string | null
          recommended_route: string | null
          removal_potential: string
          risk_level: string
          scan_id: string
          source_type: string | null
          subject_confidence: number
          subject_status: string
          thumbnail_url: string | null
          title: string
          transcript_language: string | null
          transcript_state: string | null
          updated_at: string
          user_id: string
          verification_reason: string | null
          video_id: string
          video_url: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          allegation_matched?: boolean | null
          allegation_signals?: string[] | null
          analysis?: NonNullable<Json>
          assessment_reason?: string | null
          channel_class?: string
          channel_id?: string | null
          channel_title?: string | null
          channel_url?: string | null
          comment_count?: number | null
          content_types?: string[]
          created_at?: string
          description?: string | null
          discovery_queries?: string[]
          duration_seconds?: number | null
          evidence_needed?: string | null
          evidence_timestamps?: NonNullable<Json>
          evidence_verified?: boolean
          id?: string
          is_official_news?: boolean | null
          is_official_news_allegation?: boolean | null
          is_unavailable?: boolean
          like_count?: number | null
          news_topic_tags?: string[] | null
          potential_violation?: string | null
          priority_score?: number
          problematic_claim?: string | null
          published_at?: string | null
          recommended_action?: string | null
          recommended_route?: string | null
          removal_potential?: string
          risk_level?: string
          scan_id: string
          source_type?: string | null
          subject_confidence?: number
          subject_status?: string
          thumbnail_url?: string | null
          title: string
          transcript_language?: string | null
          transcript_state?: string | null
          updated_at?: string
          user_id: string
          verification_reason?: string | null
          video_id: string
          video_url: string
          view_count?: number | null
        }
        Update: {
          allegation_matched?: boolean | null
          allegation_signals?: string[] | null
          analysis?: NonNullable<Json>
          assessment_reason?: string | null
          channel_class?: string
          channel_id?: string | null
          channel_title?: string | null
          channel_url?: string | null
          comment_count?: number | null
          content_types?: string[]
          created_at?: string
          description?: string | null
          discovery_queries?: string[]
          duration_seconds?: number | null
          evidence_needed?: string | null
          evidence_timestamps?: NonNullable<Json>
          evidence_verified?: boolean
          id?: string
          is_official_news?: boolean | null
          is_official_news_allegation?: boolean | null
          is_unavailable?: boolean
          like_count?: number | null
          news_topic_tags?: string[] | null
          potential_violation?: string | null
          priority_score?: number
          problematic_claim?: string | null
          published_at?: string | null
          recommended_action?: string | null
          recommended_route?: string | null
          removal_potential?: string
          risk_level?: string
          scan_id?: string
          source_type?: string | null
          subject_confidence?: number
          subject_status?: string
          thumbnail_url?: string | null
          title?: string
          transcript_language?: string | null
          transcript_state?: string | null
          updated_at?: string
          user_id?: string
          verification_reason?: string | null
          video_id?: string
          video_url?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "youtube_removal_findings_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "youtube_removal_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      youtube_removal_scans: {
        Row: {
          actionable_count: number
          aliases: string[]
          completed_at: string | null
          created_at: string
          discovered_count: number
          error_message: string | null
          excluded_news_count: number
          failed_stage: string | null
          failure_code: string | null
          id: string
          language_hint: string | null
          not_subject_count: number
          progress: number
          queries: string[]
          source_scope: string
          stage: string | null
          started_at: string | null
          stats: NonNullable<Json>
          status: string
          target_name: string
          updated_at: string
          user_id: string
          verified_count: number
        }
        ComputedFields: never
        Insert: {
          actionable_count?: number
          aliases?: string[]
          completed_at?: string | null
          created_at?: string
          discovered_count?: number
          error_message?: string | null
          excluded_news_count?: number
          failed_stage?: string | null
          failure_code?: string | null
          id?: string
          language_hint?: string | null
          not_subject_count?: number
          progress?: number
          queries?: string[]
          source_scope?: string
          stage?: string | null
          started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          target_name: string
          updated_at?: string
          user_id: string
          verified_count?: number
        }
        Update: {
          actionable_count?: number
          aliases?: string[]
          completed_at?: string | null
          created_at?: string
          discovered_count?: number
          error_message?: string | null
          excluded_news_count?: number
          failed_stage?: string | null
          failure_code?: string | null
          id?: string
          language_hint?: string | null
          not_subject_count?: number
          progress?: number
          queries?: string[]
          source_scope?: string
          stage?: string | null
          started_at?: string | null
          stats?: NonNullable<Json>
          status?: string
          target_name?: string
          updated_at?: string
          user_id?: string
          verified_count?: number
        }
        Relationships: []
      }
      youtube_search_cache: {
        Row: {
          created_at: string
          expires_at: string
          fetched_at: string
          id: string
          normalized_query: string
          order_mode: string
          page_number: number
          region_code: string | null
          result_count: number
          video_results: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          fetched_at?: string
          id?: string
          normalized_query: string
          order_mode?: string
          page_number?: number
          region_code?: string | null
          result_count?: number
          video_results?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          expires_at?: string
          fetched_at?: string
          id?: string
          normalized_query?: string
          order_mode?: string
          page_number?: number
          region_code?: string | null
          result_count?: number
          video_results?: NonNullable<Json>
        }
        Relationships: []
      }
      youtube_verification_challenges: {
        Row: {
          asset_id: string
          code: string
          created_at: string
          evidence: Json | null
          expires_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          code: string
          created_at?: string
          evidence?: Json | null
          expires_at: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          asset_id?: string
          code?: string
          created_at?: string
          evidence?: Json | null
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "youtube_verification_challenges_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "digital_assets"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      enforcement_delivery_status: {
        Row: {
          case_id: string | null
          created_at: string | null
          destination_email: string | null
          effective_status: string | null
          enforcement_request_id: string | null
          error: string | null
          from_email: string | null
          id: string | null
          intended_recipient: string | null
          latest_event_at: string | null
          latest_event_reason: string | null
          latest_event_type: string | null
          latest_provider_event: string | null
          provider: string | null
          provider_message_id: string | null
          recorded_status: string | null
          sent_at: string | null
          subject: string | null
          test_mode: boolean | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      _prospect_import_package_findings: {
        Args: { _package_id: string }
        Returns: number
      }
      acquire_deepfake_scan_continuation: {
        Args: { p_scan_id: string }
        Returns: {
          heartbeat_at: string
          lease_expires_at: string
          scan_id: string
          scan_run_token: string
        }[]
      }
      agent_claim_assessment: {
        Args: { p_client: string; p_hash: string }
        Returns: string
      }
      agent_create_assessment: {
        Args: { p_actor: string; p_key: string; p_name: string; p_url: string }
        Returns: string
      }
      agent_update_configuration: {
        Args: { p_actor: string; p_change: Json }
        Returns: undefined
      }
      claim_next_enforcement_job: {
        Args: { p_worker_id: string }
        Returns: {
          attempts: number
          case_id: string | null
          created_at: string
          error: string | null
          id: string
          job_type: string
          locked_at: string | null
          locked_by: string | null
          max_attempts: number
          payload: NonNullable<Json>
          scheduled_at: string
          status: string
          updated_at: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "enforcement_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_signup_invite: {
        Args: { _code_hash: string; _email: string }
        Returns: {
          account_type: string
          invite_id: string
        }[]
      }
      eip_admin_list_access: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          enabled: boolean
          requested_at: string
          updated_at: string
          user_id: string
        }[]
      }
      eip_admin_set_access: {
        Args: { _enabled: boolean; _user: string }
        Returns: string
      }
      eip_enabled: { Args: { _uid: string }; Returns: boolean }
      eip_request_is_worker: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      eip_worker_claim: {
        Args: {
          _limit: number
          _max_attempts: number
          _stale_seconds: number
          _token: string
          _worker: string
        }
        Returns: {
          attempt_count: number
          authorization_ref: string
          authorized_identity: string | null
          certificate_id: string | null
          claimed_at: string | null
          completed_at: string | null
          config_sha256: string | null
          created_at: string
          current_stage: string | null
          engine_job_id: string | null
          engine_version: string | null
          error_code: string | null
          error_message: string | null
          evaluation_version: string | null
          heartbeat_at: string | null
          height: number | null
          id: string
          image_name: string
          manifest: Json | null
          mime_type: string
          original_sha256: string
          protected_sha256: string | null
          protected_storage_path: string | null
          reason_codes: string[]
          research_base_version: string | null
          size_bytes: number | null
          started_at: string | null
          status: string
          storage_path: string
          user_id: string
          width: number | null
          worker_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "eip_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      eip_worker_claim_reevals: {
        Args: {
          _limit: number
          _max_attempts: number
          _stale_seconds: number
          _token: string
          _worker: string
        }
        Returns: {
          engine_evaluation_id: string
          engine_job_id: string
          id: string
          job_id: string
          protected_sha256: string
          protected_storage_path: string
        }[]
      }
      eip_worker_idle: {
        Args: { _force: boolean; _token: string }
        Returns: boolean
      }
      eip_worker_report: {
        Args: { _log: Json; _status: Json; _token: string }
        Returns: undefined
      }
      eip_worker_token_valid: { Args: { _token: string }; Returns: boolean }
      eip_worker_update: {
        Args: {
          _evaluation: Json
          _job: string
          _patch: Json
          _token: string
          _worker: string
        }
        Returns: undefined
      }
      eip_worker_update_reeval: {
        Args: {
          _engine_evaluation_id: string
          _error_code: string
          _evaluation: Json
          _id: string
          _status: string
          _token: string
          _worker: string
        }
        Returns: undefined
      }
      get_public_verification: {
        Args: { _slug: string }
        Returns: {
          auth_number: string
          authorization_status: Database["public"]["Enums"]["authorization_status"]
          certificate_number: string
          client_id: string
          company_name: string
          display_name: string
          enforcement_enabled: boolean
          expires_at: string
          issued_at: string
          public_slug: string
          score: number
          status: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_prospect_staff: { Args: { _user_id: string }; Returns: boolean }
      is_prospect_worker: { Args: Record<PropertyKey, never>; Returns: boolean }
      join_waitlist: {
        Args: {
          p_email: string
          p_email_normalized: string
          p_enquiry_department?: string
          p_full_name: string
          p_id_prefix?: string
          p_media_type?: string
          p_message?: string
          p_organization?: string
          p_partnership_type?: string
          p_persona: string
          p_phone: string
          p_phone_normalized: string
          p_platforms?: string[]
          p_privacy_topic?: string
          p_profile_name?: string
          p_profile_type?: string
          p_protection_service?: string
          p_referrer?: string
          p_relevant_url?: string
          p_role_title?: string
          p_security_topic?: string
          p_source?: string
          p_source_cta?: string
          p_source_page?: string
          p_utm_campaign?: string
          p_utm_medium?: string
          p_utm_source?: string
        }
        Returns: {
          result_status: string
          result_waitlist_id: string
        }[]
      }
      prospect_claim_my_packages: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          identity_snapshot: Json
          profile_prefilled_at: string
          scan_id: string
          status: string
        }[]
      }
      prospect_import_my_findings: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      prospect_import_package_findings: {
        Args: { _package_id: string }
        Returns: number
      }
      prospect_link_package_to_client_email: {
        Args: { _email: string; _package_id: string }
        Returns: string
      }
      prospect_mark_my_package_prefilled: {
        Args: { _package_id: string }
        Returns: boolean
      }
      prospect_worker_token_valid: {
        Args: { _token: string }
        Returns: boolean
      }
      record_route_outcome: {
        Args: { p_domain: string; p_outcome: string }
        Returns: undefined
      }
      release_signup_invite: {
        Args: { _invite_id: string }
        Returns: undefined
      }
      waitlist_public_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
    }
    Enums: {
      account_type_enum: "personal" | "business"
      app_role:
        | "admin"
        | "analyst"
        | "user"
        | "super_admin"
        | "partner"
        | "staff"
      asset_kind_enum:
        | "name"
        | "brand"
        | "company"
        | "product"
        | "social_account"
        | "youtube_channel"
        | "website"
        | "logo"
        | "image"
        | "video"
        | "copyright"
      asset_verification_status:
        | "UNVERIFIED"
        | "CODE_GENERATED"
        | "VERIFICATION_PENDING"
        | "VERIFIED"
        | "REJECTED"
        | "EXPIRED"
        | "REVOKED"
      authorization_level_enum:
        | "monitoring"
        | "monitoring_evidence"
        | "monitoring_enforcement"
        | "full_protection"
      authorization_status:
        | "DRAFT"
        | "AWAITING_KYC"
        | "AWAITING_FACE_VERIFICATION"
        | "AWAITING_ASSET_VERIFICATION"
        | "AWAITING_SIGNATURE"
        | "SIGNED"
        | "UNDER_ADMIN_REVIEW"
        | "ACTIVE"
        | "REJECTED"
        | "SUSPENDED"
        | "REVOKED"
        | "EXPIRED"
      authorization_status_enum:
        | "pending"
        | "authorized"
        | "enterprise_authorized"
      automation_adapter: "youtube_copyright" | "youtube_community"
      automation_job_status:
        | "queued"
        | "running"
        | "review_ready"
        | "submitted"
        | "failed"
        | "cancelled"
      automation_platform: "youtube"
      channel_watch_analysis_status:
        | "pending"
        | "running"
        | "completed"
        | "failed"
        | "skipped"
      channel_watch_classification:
        | "not_relevant"
        | "informational"
        | "commentary_no_violation"
        | "potential_harm"
        | "potential_copyright"
        | "potential_impersonation"
        | "potential_privacy"
        | "potential_manipulated"
        | "potential_harassment"
        | "potential_false_allegation"
      channel_watch_priority: "critical" | "high" | "standard" | "low"
      channel_watch_review_status:
        | "not_required"
        | "pending"
        | "approved"
        | "dismissed"
        | "escalated"
      channel_watch_status: "active" | "paused" | "error"
      client_type_enum:
        | "individual"
        | "celebrity"
        | "creator"
        | "business"
        | "corporate"
        | "agency"
      discovered_account_status:
        | "discovered"
        | "likely_official"
        | "user_confirmed"
        | "ownership_pending"
        | "verified"
        | "rejected"
      discovered_platform:
        | "youtube"
        | "instagram"
        | "facebook"
        | "tiktok"
        | "x"
        | "linkedin"
        | "reddit"
        | "website"
      discovered_user_decision: "confirmed" | "not_mine" | "unsure"
      discovery_source:
        | "firecrawl_search"
        | "website_links"
        | "cross_link"
        | "manual"
      discovery_subject_kind:
        | "person"
        | "brand"
        | "company"
        | "domain"
        | "handle"
        | "website"
      enterprise_doc_type_enum:
        | "authorization_letter"
        | "agency_agreement"
        | "power_of_attorney"
        | "brand_protection"
      evidence_content_position:
        | "SUPPORTIVE"
        | "NEUTRAL"
        | "CRITICAL"
        | "HOSTILE"
        | "UNKNOWN"
      evidence_review_status:
        | "AUTOMATED_LEAD"
        | "REVIEW_REQUIRED"
        | "REVIEWED_NO_VIOLATION"
        | "REVIEWED_POTENTIAL_VIOLATION"
        | "ESCALATION_RECOMMENDED"
        | "LEGAL_REVIEW_REQUIRED"
      evidence_statement_type:
        | "FACT"
        | "OPINION"
        | "INSULT"
        | "THREAT"
        | "SATIRE"
        | "NEWS_REPORT"
        | "UNKNOWN"
      face_profile_status:
        | "NOT_STARTED"
        | "CONSENT_REQUIRED"
        | "CAMERA_PERMISSION_REQUIRED"
        | "CAPTURE_IN_PROGRESS"
        | "LIVENESS_PROCESSING"
        | "LIVENESS_FAILED"
        | "QUALITY_FAILED"
        | "FACE_VERIFIED"
        | "MANUAL_REVIEW"
        | "DELETION_REQUESTED"
        | "DELETED"
        | "DEFERRED"
        | "FACE_VERIFIED_VIA_PROTECTED_ASSET"
      kyc_status:
        | "NOT_STARTED"
        | "SESSION_CREATED"
        | "IN_PROGRESS"
        | "SUBMITTED"
        | "APPROVED"
        | "DECLINED"
        | "RESUBMISSION_REQUIRED"
        | "EXPIRED"
        | "MANUAL_REVIEW"
      onboarding_overall_status:
        | "NOT_STARTED"
        | "IN_PROGRESS"
        | "ACTION_REQUIRED"
        | "UNDER_REVIEW"
        | "VERIFIED"
        | "REJECTED"
        | "COMPLETED"
      platform_credential_status: "active" | "expired" | "login_required"
      prospect_capability_status: "ran" | "unavailable"
      prospect_coverage_state:
        | "COMPLETE"
        | "PARTIAL"
        | "LIMITED"
        | "INSUFFICIENT"
      prospect_finding_state:
        | "DISCOVERED"
        | "CLASSIFIED"
        | "NEEDS_HUMAN_REVIEW"
        | "VERIFIED"
        | "REJECTED"
        | "ESCALATED"
      prospect_identity_bucket:
        | "MATCHED"
        | "POSSIBLE_MATCH"
        | "NEEDS_IDENTITY_REVIEW"
        | "UNRELATED"
      prospect_risk_band:
        | "INSUFFICIENT_DATA"
        | "PENDING_VERIFICATION"
        | "LOW"
        | "MODERATE"
        | "HIGH"
        | "CRITICAL"
      prospect_scan_status:
        | "queued"
        | "running"
        | "completed"
        | "partial"
        | "failed"
        | "cancelled"
      prospect_score_kind: "PRELIMINARY_EXPOSURE" | "VERIFIED_RISK"
      prospect_source_state:
        | "not_scanned"
        | "connecting"
        | "scanning"
        | "results_found"
        | "no_results"
        | "unavailable"
        | "provider_error"
        | "policy_disabled"
      signature_status:
        | "DRAFT"
        | "READY_FOR_REVIEW"
        | "AWAITING_SIGNATURE"
        | "AWAITING_OTP"
        | "SIGNED"
        | "VOIDED"
        | "SUPERSEDED"
      verification_method:
        | "oauth"
        | "domain_dns"
        | "domain_meta"
        | "business_email"
        | "bio_code"
        | "document"
        | "admin_review"
      verification_state: "pending" | "passed" | "failed" | "expired"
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
      account_type_enum: ["personal", "business"],
      app_role: ["admin", "analyst", "user", "super_admin", "partner", "staff"],
      asset_kind_enum: [
        "name",
        "brand",
        "company",
        "product",
        "social_account",
        "youtube_channel",
        "website",
        "logo",
        "image",
        "video",
        "copyright",
      ],
      asset_verification_status: [
        "UNVERIFIED",
        "CODE_GENERATED",
        "VERIFICATION_PENDING",
        "VERIFIED",
        "REJECTED",
        "EXPIRED",
        "REVOKED",
      ],
      authorization_level_enum: [
        "monitoring",
        "monitoring_evidence",
        "monitoring_enforcement",
        "full_protection",
      ],
      authorization_status: [
        "DRAFT",
        "AWAITING_KYC",
        "AWAITING_FACE_VERIFICATION",
        "AWAITING_ASSET_VERIFICATION",
        "AWAITING_SIGNATURE",
        "SIGNED",
        "UNDER_ADMIN_REVIEW",
        "ACTIVE",
        "REJECTED",
        "SUSPENDED",
        "REVOKED",
        "EXPIRED",
      ],
      authorization_status_enum: [
        "pending",
        "authorized",
        "enterprise_authorized",
      ],
      automation_adapter: ["youtube_copyright", "youtube_community"],
      automation_job_status: [
        "queued",
        "running",
        "review_ready",
        "submitted",
        "failed",
        "cancelled",
      ],
      automation_platform: ["youtube"],
      channel_watch_analysis_status: [
        "pending",
        "running",
        "completed",
        "failed",
        "skipped",
      ],
      channel_watch_classification: [
        "not_relevant",
        "informational",
        "commentary_no_violation",
        "potential_harm",
        "potential_copyright",
        "potential_impersonation",
        "potential_privacy",
        "potential_manipulated",
        "potential_harassment",
        "potential_false_allegation",
      ],
      channel_watch_priority: ["critical", "high", "standard", "low"],
      channel_watch_review_status: [
        "not_required",
        "pending",
        "approved",
        "dismissed",
        "escalated",
      ],
      channel_watch_status: ["active", "paused", "error"],
      client_type_enum: [
        "individual",
        "celebrity",
        "creator",
        "business",
        "corporate",
        "agency",
      ],
      discovered_account_status: [
        "discovered",
        "likely_official",
        "user_confirmed",
        "ownership_pending",
        "verified",
        "rejected",
      ],
      discovered_platform: [
        "youtube",
        "instagram",
        "facebook",
        "tiktok",
        "x",
        "linkedin",
        "reddit",
        "website",
      ],
      discovered_user_decision: ["confirmed", "not_mine", "unsure"],
      discovery_source: [
        "firecrawl_search",
        "website_links",
        "cross_link",
        "manual",
      ],
      discovery_subject_kind: [
        "person",
        "brand",
        "company",
        "domain",
        "handle",
        "website",
      ],
      enterprise_doc_type_enum: [
        "authorization_letter",
        "agency_agreement",
        "power_of_attorney",
        "brand_protection",
      ],
      evidence_content_position: [
        "SUPPORTIVE",
        "NEUTRAL",
        "CRITICAL",
        "HOSTILE",
        "UNKNOWN",
      ],
      evidence_review_status: [
        "AUTOMATED_LEAD",
        "REVIEW_REQUIRED",
        "REVIEWED_NO_VIOLATION",
        "REVIEWED_POTENTIAL_VIOLATION",
        "ESCALATION_RECOMMENDED",
        "LEGAL_REVIEW_REQUIRED",
      ],
      evidence_statement_type: [
        "FACT",
        "OPINION",
        "INSULT",
        "THREAT",
        "SATIRE",
        "NEWS_REPORT",
        "UNKNOWN",
      ],
      face_profile_status: [
        "NOT_STARTED",
        "CONSENT_REQUIRED",
        "CAMERA_PERMISSION_REQUIRED",
        "CAPTURE_IN_PROGRESS",
        "LIVENESS_PROCESSING",
        "LIVENESS_FAILED",
        "QUALITY_FAILED",
        "FACE_VERIFIED",
        "MANUAL_REVIEW",
        "DELETION_REQUESTED",
        "DELETED",
        "DEFERRED",
        "FACE_VERIFIED_VIA_PROTECTED_ASSET",
      ],
      kyc_status: [
        "NOT_STARTED",
        "SESSION_CREATED",
        "IN_PROGRESS",
        "SUBMITTED",
        "APPROVED",
        "DECLINED",
        "RESUBMISSION_REQUIRED",
        "EXPIRED",
        "MANUAL_REVIEW",
      ],
      onboarding_overall_status: [
        "NOT_STARTED",
        "IN_PROGRESS",
        "ACTION_REQUIRED",
        "UNDER_REVIEW",
        "VERIFIED",
        "REJECTED",
        "COMPLETED",
      ],
      platform_credential_status: ["active", "expired", "login_required"],
      prospect_capability_status: ["ran", "unavailable"],
      prospect_coverage_state: [
        "COMPLETE",
        "PARTIAL",
        "LIMITED",
        "INSUFFICIENT",
      ],
      prospect_finding_state: [
        "DISCOVERED",
        "CLASSIFIED",
        "NEEDS_HUMAN_REVIEW",
        "VERIFIED",
        "REJECTED",
        "ESCALATED",
      ],
      prospect_identity_bucket: [
        "MATCHED",
        "POSSIBLE_MATCH",
        "NEEDS_IDENTITY_REVIEW",
        "UNRELATED",
      ],
      prospect_risk_band: [
        "INSUFFICIENT_DATA",
        "PENDING_VERIFICATION",
        "LOW",
        "MODERATE",
        "HIGH",
        "CRITICAL",
      ],
      prospect_scan_status: [
        "queued",
        "running",
        "completed",
        "partial",
        "failed",
        "cancelled",
      ],
      prospect_score_kind: ["PRELIMINARY_EXPOSURE", "VERIFIED_RISK"],
      prospect_source_state: [
        "not_scanned",
        "connecting",
        "scanning",
        "results_found",
        "no_results",
        "unavailable",
        "provider_error",
        "policy_disabled",
      ],
      signature_status: [
        "DRAFT",
        "READY_FOR_REVIEW",
        "AWAITING_SIGNATURE",
        "AWAITING_OTP",
        "SIGNED",
        "VOIDED",
        "SUPERSEDED",
      ],
      verification_method: [
        "oauth",
        "domain_dns",
        "domain_meta",
        "business_email",
        "bio_code",
        "document",
        "admin_review",
      ],
      verification_state: ["pending", "passed", "failed", "expired"],
    },
  },
} as const
