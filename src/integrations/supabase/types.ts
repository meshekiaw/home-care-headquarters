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
      agency_credentials: {
        Row: {
          created_at: string
          credential_name: string
          credential_number: string | null
          credential_type: string
          document_url: string | null
          expiry_date: string | null
          id: string
          issue_date: string | null
          issuing_organization: string | null
          notes: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          credential_name: string
          credential_number?: string | null
          credential_type: string
          document_url?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_organization?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credential_name?: string
          credential_number?: string | null
          credential_type?: string
          document_url?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_organization?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agency_form_defaults: {
        Row: {
          attending_physician: string
          attending_physician_provider_id: string
          id: string
          in_service_program_start_date: string | null
          mailing_address: string
          projected_end_date_of_service: string
          provider_id_number: string
          provider_name: string
          referral_source: string
          section_xi_certification: string
          section_xi_comments: string
          singleton: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          attending_physician?: string
          attending_physician_provider_id?: string
          id?: string
          in_service_program_start_date?: string | null
          mailing_address?: string
          projected_end_date_of_service?: string
          provider_id_number?: string
          provider_name?: string
          referral_source?: string
          section_xi_certification?: string
          section_xi_comments?: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          attending_physician?: string
          attending_physician_provider_id?: string
          id?: string
          in_service_program_start_date?: string | null
          mailing_address?: string
          projected_end_date_of_service?: string
          provider_id_number?: string
          provider_name?: string
          referral_source?: string
          section_xi_certification?: string
          section_xi_comments?: string
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      appointments: {
        Row: {
          caregiver_id: string
          client_id: string
          created_at: string
          description: string | null
          end_time: string
          id: string
          notes: string | null
          start_time: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          caregiver_id: string
          client_id: string
          created_at?: string
          description?: string | null
          end_time: string
          id?: string
          notes?: string | null
          start_time: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          caregiver_id?: string
          client_id?: string
          created_at?: string
          description?: string | null
          end_time?: string
          id?: string
          notes?: string | null
          start_time?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_618_forms: {
        Row: {
          amendment_reason: string | null
          amends_form_id: string | null
          client_id: string
          client_signature_exception_reason: string | null
          client_signature_status: string
          client_signs_by_mark: boolean
          content_hash: string | null
          created_at: string
          form_data: Json
          id: string
          last_autosaved_at: string | null
          nurse_assessment_id: string
          nurse_id: string | null
          signed_at: string | null
          status: string
          updated_at: string
          user_id: string
          version: number
        }
        Insert: {
          amendment_reason?: string | null
          amends_form_id?: string | null
          client_id: string
          client_signature_exception_reason?: string | null
          client_signature_status?: string
          client_signs_by_mark?: boolean
          content_hash?: string | null
          created_at?: string
          form_data?: Json
          id?: string
          last_autosaved_at?: string | null
          nurse_assessment_id: string
          nurse_id?: string | null
          signed_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          amendment_reason?: string | null
          amends_form_id?: string | null
          client_id?: string
          client_signature_exception_reason?: string | null
          client_signature_status?: string
          client_signs_by_mark?: boolean
          content_hash?: string | null
          created_at?: string
          form_data?: Json
          id?: string
          last_autosaved_at?: string | null
          nurse_assessment_id?: string
          nurse_id?: string | null
          signed_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "assessment_618_forms_amends_form_id_fkey"
            columns: ["amends_form_id"]
            isOneToOne: false
            referencedRelation: "assessment_618_forms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_618_forms_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_618_forms_nurse_assessment_id_fkey"
            columns: ["nurse_assessment_id"]
            isOneToOne: false
            referencedRelation: "nurse_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_618_forms_nurse_id_fkey"
            columns: ["nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_618_signatures: {
        Row: {
          attestation_text: string
          captured_by_user_id: string | null
          content_hash: string | null
          content_snapshot: Json
          created_at: string
          form_id: string
          id: string
          ip_address: string | null
          signature_data: string
          signature_slot: string | null
          signed_at: string
          signer_name: string
          signer_relationship: string | null
          signer_role_description: string | null
          signer_type: string
          signer_user_id: string | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          attestation_text: string
          captured_by_user_id?: string | null
          content_hash?: string | null
          content_snapshot?: Json
          created_at?: string
          form_id: string
          id?: string
          ip_address?: string | null
          signature_data: string
          signature_slot?: string | null
          signed_at?: string
          signer_name: string
          signer_relationship?: string | null
          signer_role_description?: string | null
          signer_type: string
          signer_user_id?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          attestation_text?: string
          captured_by_user_id?: string | null
          content_hash?: string | null
          content_snapshot?: Json
          created_at?: string
          form_id?: string
          id?: string
          ip_address?: string | null
          signature_data?: string
          signature_slot?: string | null
          signed_at?: string
          signer_name?: string
          signer_relationship?: string | null
          signer_role_description?: string | null
          signer_type?: string
          signer_user_id?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_618_signatures_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "assessment_618_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_handoffs: {
        Row: {
          assessment_id: string
          created_at: string
          id: string
          picked_up_at: string | null
          picked_up_by_nurse_id: string | null
          reason: string | null
          released_at: string
          released_by_nurse_id: string
          status: string
          user_id: string
        }
        Insert: {
          assessment_id: string
          created_at?: string
          id?: string
          picked_up_at?: string | null
          picked_up_by_nurse_id?: string | null
          reason?: string | null
          released_at?: string
          released_by_nurse_id: string
          status?: string
          user_id: string
        }
        Update: {
          assessment_id?: string
          created_at?: string
          id?: string
          picked_up_at?: string | null
          picked_up_by_nurse_id?: string | null
          reason?: string | null
          released_at?: string
          released_by_nurse_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_handoffs_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "client_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_handoffs_picked_up_by_nurse_id_fkey"
            columns: ["picked_up_by_nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_handoffs_released_by_nurse_id_fkey"
            columns: ["released_by_nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          table_name: string
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      call_off_events: {
        Row: {
          ai_response: Json | null
          caregiver_id: string | null
          caregiver_name: string | null
          client_id: string | null
          client_name: string | null
          created_at: string
          created_by: string
          id: string
          notes: string | null
          payer: string | null
          reason: string
          service_type: string | null
          shift_end: string | null
          shift_start: string
          updated_at: string
          urgency: string
        }
        Insert: {
          ai_response?: Json | null
          caregiver_id?: string | null
          caregiver_name?: string | null
          client_id?: string | null
          client_name?: string | null
          created_at?: string
          created_by?: string
          id?: string
          notes?: string | null
          payer?: string | null
          reason: string
          service_type?: string | null
          shift_end?: string | null
          shift_start: string
          updated_at?: string
          urgency?: string
        }
        Update: {
          ai_response?: Json | null
          caregiver_id?: string | null
          caregiver_name?: string | null
          client_id?: string | null
          client_name?: string | null
          created_at?: string
          created_by?: string
          id?: string
          notes?: string | null
          payer?: string | null
          reason?: string
          service_type?: string | null
          shift_end?: string | null
          shift_start?: string
          updated_at?: string
          urgency?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_off_events_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_off_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      care_plans: {
        Row: {
          client_id: string
          created_at: string
          description: string | null
          end_date: string | null
          frequency: string | null
          goals: string | null
          id: string
          start_date: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          client_id: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          frequency?: string | null
          goals?: string | null
          id?: string
          start_date?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          frequency?: string | null
          goals?: string | null
          id?: string
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "care_plans_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_access_events: {
        Row: {
          actor_email: string
          actor_id: string
          caregiver_id: string
          caregiver_name: string
          created_at: string
          detail: string | null
          email: string
          event: string
          id: string
          request_id: string
        }
        Insert: {
          actor_email: string
          actor_id: string
          caregiver_id: string
          caregiver_name: string
          created_at?: string
          detail?: string | null
          email: string
          event: string
          id?: string
          request_id: string
        }
        Update: {
          actor_email?: string
          actor_id?: string
          caregiver_id?: string
          caregiver_name?: string
          created_at?: string
          detail?: string | null
          email?: string
          event?: string
          id?: string
          request_id?: string
        }
        Relationships: []
      }
      caregiver_activity_log: {
        Row: {
          activity_type: string
          actor_id: string | null
          caregiver_id: string
          created_at: string
          id: string
          metadata: Json
          summary: string
        }
        Insert: {
          activity_type: string
          actor_id?: string | null
          caregiver_id: string
          created_at?: string
          id?: string
          metadata?: Json
          summary: string
        }
        Update: {
          activity_type?: string
          actor_id?: string | null
          caregiver_id?: string
          created_at?: string
          id?: string
          metadata?: Json
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_activity_log_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_applications: {
        Row: {
          caregiver_id: string
          created_at: string
          form_data: Json
          id: string
          status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          caregiver_id: string
          created_at?: string
          form_data?: Json
          id?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          caregiver_id?: string
          created_at?: string
          form_data?: Json
          id?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_applications_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: true
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_availability: {
        Row: {
          caregiver_id: string
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_available: boolean
          notes: string | null
          start_time: string
          user_id: string
        }
        Insert: {
          caregiver_id: string
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          is_available?: boolean
          notes?: string | null
          start_time: string
          user_id: string
        }
        Update: {
          caregiver_id?: string
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          is_available?: boolean
          notes?: string | null
          start_time?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_availability_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_credentials: {
        Row: {
          caregiver_document_id: string | null
          caregiver_id: string
          created_at: string
          credential_name: string
          credential_number: string | null
          credential_type: string
          document_url: string | null
          expiry_date: string | null
          id: string
          issue_date: string | null
          issuing_organization: string | null
          notes: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          caregiver_document_id?: string | null
          caregiver_id: string
          created_at?: string
          credential_name: string
          credential_number?: string | null
          credential_type: string
          document_url?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_organization?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          caregiver_document_id?: string | null
          caregiver_id?: string
          created_at?: string
          credential_name?: string
          credential_number?: string | null
          credential_type?: string
          document_url?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_organization?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_credentials_caregiver_document_id_fkey"
            columns: ["caregiver_document_id"]
            isOneToOne: false
            referencedRelation: "caregiver_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caregiver_credentials_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_document_access_tickets: {
        Row: {
          created_at: string
          document_id: string
          expires_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          document_id: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          document_id?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_document_access_tickets_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "caregiver_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_document_view_log: {
        Row: {
          admin_id: string
          caregiver_id: string
          document_id: string
          file_name: string
          id: string
          object_path: string
          viewed_at: string
        }
        Insert: {
          admin_id: string
          caregiver_id: string
          document_id: string
          file_name: string
          id?: string
          object_path: string
          viewed_at?: string
        }
        Update: {
          admin_id?: string
          caregiver_id?: string
          document_id?: string
          file_name?: string
          id?: string
          object_path?: string
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_document_view_log_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caregiver_document_view_log_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "caregiver_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_documents: {
        Row: {
          archived_at: string | null
          caregiver_id: string
          file_name: string
          file_size: number
          id: string
          mime_type: string
          object_path: string
          step_id: string
          uploaded_at: string
          uploaded_by: string
        }
        Insert: {
          archived_at?: string | null
          caregiver_id: string
          file_name: string
          file_size: number
          id?: string
          mime_type: string
          object_path: string
          step_id: string
          uploaded_at?: string
          uploaded_by: string
        }
        Update: {
          archived_at?: string | null
          caregiver_id?: string
          file_name?: string
          file_size?: number
          id?: string
          mime_type?: string
          object_path?: string
          step_id?: string
          uploaded_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_documents_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caregiver_documents_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "caregiver_onboarding_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_email_repairs: {
        Row: {
          action: string
          actor_id: string
          caregiver_id: string
          created_at: string
          expires_at: string
          old_account_id: string
          old_email: string
          request_id: string
          state: string
          target_account_id: string
          target_email: string
        }
        Insert: {
          action: string
          actor_id: string
          caregiver_id: string
          created_at?: string
          expires_at?: string
          old_account_id: string
          old_email: string
          request_id: string
          state?: string
          target_account_id: string
          target_email: string
        }
        Update: {
          action?: string
          actor_id?: string
          caregiver_id?: string
          created_at?: string
          expires_at?: string
          old_account_id?: string
          old_email?: string
          request_id?: string
          state?: string
          target_account_id?: string
          target_email?: string
        }
        Relationships: []
      }
      caregiver_onboarding: {
        Row: {
          archived_at: string | null
          caregiver_id: string
          created_at: string
          id: string
        }
        Insert: {
          archived_at?: string | null
          caregiver_id: string
          created_at?: string
          id?: string
        }
        Update: {
          archived_at?: string | null
          caregiver_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_onboarding_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: true
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_onboarding_admin_events: {
        Row: {
          actor_id: string
          actor_name: string
          created_at: string
          event_type: string
          id: string
          note: string | null
          onboarding_id: string
          step_id: string | null
        }
        Insert: {
          actor_id: string
          actor_name: string
          created_at?: string
          event_type: string
          id?: string
          note?: string | null
          onboarding_id: string
          step_id?: string | null
        }
        Update: {
          actor_id?: string
          actor_name?: string
          created_at?: string
          event_type?: string
          id?: string
          note?: string | null
          onboarding_id?: string
          step_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_onboarding_admin_events_onboarding_id_fkey"
            columns: ["onboarding_id"]
            isOneToOne: false
            referencedRelation: "caregiver_onboarding"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caregiver_onboarding_admin_events_onboarding_id_fkey"
            columns: ["onboarding_id"]
            isOneToOne: false
            referencedRelation: "caregiver_onboarding_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caregiver_onboarding_admin_events_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "caregiver_onboarding_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_onboarding_admin_notes: {
        Row: {
          admin_note: string
          original_seen_date: string | null
          step_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          admin_note?: string
          original_seen_date?: string | null
          step_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          admin_note?: string
          original_seen_date?: string | null
          step_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_onboarding_admin_notes_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: true
            referencedRelation: "caregiver_onboarding_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_onboarding_step_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          new_status: string
          note: string | null
          old_status: string | null
          step_id: string
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_status: string
          note?: string | null
          old_status?: string | null
          step_id: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_status?: string
          note?: string | null
          old_status?: string | null
          step_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_onboarding_step_history_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "caregiver_onboarding_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_onboarding_steps: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          certificate_name: string | null
          file_paths: string[]
          id: string
          no_certificate: boolean
          onboarding_id: string
          sent_back_at: string | null
          sent_back_reason: string | null
          status: string
          step_key: string
          step_label: string
          step_number: number
          submitted_at: string | null
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          certificate_name?: string | null
          file_paths?: string[]
          id?: string
          no_certificate?: boolean
          onboarding_id: string
          sent_back_at?: string | null
          sent_back_reason?: string | null
          status?: string
          step_key: string
          step_label: string
          step_number: number
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          certificate_name?: string | null
          file_paths?: string[]
          id?: string
          no_certificate?: boolean
          onboarding_id?: string
          sent_back_at?: string | null
          sent_back_reason?: string | null
          status?: string
          step_key?: string
          step_label?: string
          step_number?: number
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_onboarding_steps_onboarding_id_fkey"
            columns: ["onboarding_id"]
            isOneToOne: false
            referencedRelation: "caregiver_onboarding"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caregiver_onboarding_steps_onboarding_id_fkey"
            columns: ["onboarding_id"]
            isOneToOne: false
            referencedRelation: "caregiver_onboarding_summary"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_sign_in_history: {
        Row: {
          caregiver_id: string
          event_key: string
          id: string
          recorded_at: string
          signed_in_at: string
          source: string
          user_id: string
        }
        Insert: {
          caregiver_id: string
          event_key: string
          id?: string
          recorded_at?: string
          signed_in_at: string
          source: string
          user_id: string
        }
        Update: {
          caregiver_id?: string
          event_key?: string
          id?: string
          recorded_at?: string
          signed_in_at?: string
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_sign_in_history_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_skills: {
        Row: {
          caregiver_id: string
          created_at: string
          id: string
          is_certified: boolean | null
          notes: string | null
          proficiency_level: string
          skill_name: string
          user_id: string
          years_experience: number | null
        }
        Insert: {
          caregiver_id: string
          created_at?: string
          id?: string
          is_certified?: boolean | null
          notes?: string | null
          proficiency_level?: string
          skill_name: string
          user_id: string
          years_experience?: number | null
        }
        Update: {
          caregiver_id?: string
          created_at?: string
          id?: string
          is_certified?: boolean | null
          notes?: string | null
          proficiency_level?: string
          skill_name?: string
          user_id?: string
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_skills_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      caregivers: {
        Row: {
          address: string | null
          adult_maltreatment_check_date: string | null
          adult_maltreatment_expiration_date: string | null
          auth_user_id: string | null
          background_check_date: string | null
          background_check_expiration_date: string | null
          child_maltreatment_check_date: string | null
          child_maltreatment_expiration_date: string | null
          city: string | null
          cleared_to_schedule: boolean
          created_at: string
          date_of_birth: string | null
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          first_name: string
          first_shift_at: string | null
          hire_date: string | null
          hourly_rate: number | null
          id: string
          last_name: string
          maltreatment_check_date: string | null
          maltreatment_expiration_date: string | null
          onboarding_required: boolean
          orientation_deadline: string | null
          phone: string | null
          service_radius_miles: number | null
          specializations: string[] | null
          ssn_encrypted: string | null
          state: string | null
          status: string
          tb_test_date: string | null
          tb_test_expiration_date: string | null
          temp_password_sent_at: string | null
          termination_date: string | null
          tmu_date: string | null
          tmu_expiration_date: string | null
          updated_at: string
          user_id: string
          zip_code: string | null
        }
        Insert: {
          address?: string | null
          adult_maltreatment_check_date?: string | null
          adult_maltreatment_expiration_date?: string | null
          auth_user_id?: string | null
          background_check_date?: string | null
          background_check_expiration_date?: string | null
          child_maltreatment_check_date?: string | null
          child_maltreatment_expiration_date?: string | null
          city?: string | null
          cleared_to_schedule?: boolean
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          first_name: string
          first_shift_at?: string | null
          hire_date?: string | null
          hourly_rate?: number | null
          id?: string
          last_name: string
          maltreatment_check_date?: string | null
          maltreatment_expiration_date?: string | null
          onboarding_required?: boolean
          orientation_deadline?: string | null
          phone?: string | null
          service_radius_miles?: number | null
          specializations?: string[] | null
          ssn_encrypted?: string | null
          state?: string | null
          status?: string
          tb_test_date?: string | null
          tb_test_expiration_date?: string | null
          temp_password_sent_at?: string | null
          termination_date?: string | null
          tmu_date?: string | null
          tmu_expiration_date?: string | null
          updated_at?: string
          user_id: string
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          adult_maltreatment_check_date?: string | null
          adult_maltreatment_expiration_date?: string | null
          auth_user_id?: string | null
          background_check_date?: string | null
          background_check_expiration_date?: string | null
          child_maltreatment_check_date?: string | null
          child_maltreatment_expiration_date?: string | null
          city?: string | null
          cleared_to_schedule?: boolean
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          first_name?: string
          first_shift_at?: string | null
          hire_date?: string | null
          hourly_rate?: number | null
          id?: string
          last_name?: string
          maltreatment_check_date?: string | null
          maltreatment_expiration_date?: string | null
          onboarding_required?: boolean
          orientation_deadline?: string | null
          phone?: string | null
          service_radius_miles?: number | null
          specializations?: string[] | null
          ssn_encrypted?: string | null
          state?: string | null
          status?: string
          tb_test_date?: string | null
          tb_test_expiration_date?: string | null
          temp_password_sent_at?: string | null
          termination_date?: string | null
          tmu_date?: string | null
          tmu_expiration_date?: string | null
          updated_at?: string
          user_id?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      client_assessments: {
        Row: {
          assessment_deadline: string | null
          assessment_name: string
          assessment_type: string
          assigned_nurse_id: string | null
          client_id: string
          completed_date: string | null
          created_at: string
          due_date: string
          family_email: string | null
          family_name: string | null
          family_phone: string | null
          id: string
          notes: string | null
          scheduled_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assessment_deadline?: string | null
          assessment_name: string
          assessment_type: string
          assigned_nurse_id?: string | null
          client_id: string
          completed_date?: string | null
          created_at?: string
          due_date: string
          family_email?: string | null
          family_name?: string | null
          family_phone?: string | null
          id?: string
          notes?: string | null
          scheduled_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_deadline?: string | null
          assessment_name?: string
          assessment_type?: string
          assigned_nurse_id?: string | null
          client_id?: string
          completed_date?: string | null
          created_at?: string
          due_date?: string
          family_email?: string | null
          family_name?: string | null
          family_phone?: string | null
          id?: string
          notes?: string | null
          scheduled_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_assessments_assigned_nurse_id_fkey"
            columns: ["assigned_nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_assessments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_authorization_history: {
        Row: {
          actor_id: string | null
          actor_name: string
          changed_at: string
          client_id: string
          id: string
          new_values: Json
          previous_values: Json
          source: string
        }
        Insert: {
          actor_id?: string | null
          actor_name: string
          changed_at?: string
          client_id: string
          id?: string
          new_values: Json
          previous_values: Json
          source: string
        }
        Update: {
          actor_id?: string | null
          actor_name?: string
          changed_at?: string
          client_id?: string
          id?: string
          new_values?: Json
          previous_values?: Json
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_authorization_history_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_authorization_progress: {
        Row: {
          approved_on: string | null
          assessment_completed_on: string | null
          assessment_id: string | null
          assessment_scheduled_at: string | null
          assessment_source: string | null
          client_id: string
          denial_reason: string | null
          denied_on: string | null
          submitted_on: string | null
          updated_at: string
        }
        Insert: {
          approved_on?: string | null
          assessment_completed_on?: string | null
          assessment_id?: string | null
          assessment_scheduled_at?: string | null
          assessment_source?: string | null
          client_id: string
          denial_reason?: string | null
          denied_on?: string | null
          submitted_on?: string | null
          updated_at?: string
        }
        Update: {
          approved_on?: string | null
          assessment_completed_on?: string | null
          assessment_id?: string | null
          assessment_scheduled_at?: string | null
          assessment_source?: string | null
          client_id?: string
          denial_reason?: string | null
          denied_on?: string | null
          submitted_on?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_authorization_progress_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_caregivers: {
        Row: {
          assigned_date: string
          caregiver_id: string
          client_id: string
          created_at: string
          id: string
          is_active: boolean | null
          notes: string | null
          role: string | null
          user_id: string
        }
        Insert: {
          assigned_date?: string
          caregiver_id: string
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          notes?: string | null
          role?: string | null
          user_id: string
        }
        Update: {
          assigned_date?: string
          caregiver_id?: string
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          notes?: string | null
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_caregivers_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_caregivers_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_documents: {
        Row: {
          category: string | null
          client_id: string
          created_at: string
          expires_at: string | null
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          name: string
          uploaded_at: string
          user_id: string
        }
        Insert: {
          category?: string | null
          client_id: string
          created_at?: string
          expires_at?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          name: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          client_id?: string
          created_at?: string
          expires_at?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          name?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_documents_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_nurses: {
        Row: {
          assigned_date: string
          client_id: string
          created_at: string
          id: string
          is_active: boolean | null
          notes: string | null
          nurse_id: string
          role: string | null
          user_id: string
        }
        Insert: {
          assigned_date?: string
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          notes?: string | null
          nurse_id: string
          role?: string | null
          user_id: string
        }
        Update: {
          assigned_date?: string
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          notes?: string | null
          nurse_id?: string
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_nurses_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_nurses_nurse_id_fkey"
            columns: ["nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
        ]
      }
      client_required_skills: {
        Row: {
          client_id: string
          created_at: string
          id: string
          minimum_proficiency: string | null
          notes: string | null
          priority: string
          requires_certification: boolean | null
          skill_name: string
          user_id: string
        }
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          minimum_proficiency?: string | null
          notes?: string | null
          priority?: string
          requires_certification?: boolean | null
          skill_name: string
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          minimum_proficiency?: string | null
          notes?: string | null
          priority?: string
          requires_certification?: boolean | null
          skill_name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_required_skills_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_status_history: {
        Row: {
          actor_id: string
          actor_name: string
          changed_at: string
          client_id: string
          effective_date: string
          expected_return_date: string | null
          id: string
          new_status: string
          previous_status: string
          reason: string | null
        }
        Insert: {
          actor_id: string
          actor_name: string
          changed_at?: string
          client_id: string
          effective_date: string
          expected_return_date?: string | null
          id?: string
          new_status: string
          previous_status: string
          reason?: string | null
        }
        Update: {
          actor_id?: string
          actor_name?: string
          changed_at?: string
          client_id?: string
          effective_date?: string
          expected_return_date?: string | null
          id?: string
          new_status?: string
          previous_status?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_status_history_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          address: string | null
          authorization_begin_date: string | null
          authorization_due_date: string | null
          authorization_expiration_date: string | null
          city: string | null
          client_class: string | null
          client_hours: number | null
          client_status: string
          client_status_date: string | null
          client_status_reason: string | null
          created_at: string
          date_of_birth: string | null
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          expected_return_date: string | null
          first_name: string
          form_618_date: string | null
          form_618_expiration_date: string | null
          id: string
          last_name: string
          medicaid_id: string | null
          notes: string | null
          nurse_visit_due_date: string | null
          payer_other: string | null
          payer_type: string
          payer_type_other: string | null
          payers: string[]
          phone: string | null
          requested_schedule: Json
          requested_schedule_notes: string | null
          state: string | null
          status: string
          updated_at: string
          user_id: string
          zip_code: string | null
        }
        Insert: {
          address?: string | null
          authorization_begin_date?: string | null
          authorization_due_date?: string | null
          authorization_expiration_date?: string | null
          city?: string | null
          client_class?: string | null
          client_hours?: number | null
          client_status?: string
          client_status_date?: string | null
          client_status_reason?: string | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          expected_return_date?: string | null
          first_name: string
          form_618_date?: string | null
          form_618_expiration_date?: string | null
          id?: string
          last_name: string
          medicaid_id?: string | null
          notes?: string | null
          nurse_visit_due_date?: string | null
          payer_other?: string | null
          payer_type?: string
          payer_type_other?: string | null
          payers?: string[]
          phone?: string | null
          requested_schedule?: Json
          requested_schedule_notes?: string | null
          state?: string | null
          status?: string
          updated_at?: string
          user_id: string
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          authorization_begin_date?: string | null
          authorization_due_date?: string | null
          authorization_expiration_date?: string | null
          city?: string | null
          client_class?: string | null
          client_hours?: number | null
          client_status?: string
          client_status_date?: string | null
          client_status_reason?: string | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          expected_return_date?: string | null
          first_name?: string
          form_618_date?: string | null
          form_618_expiration_date?: string | null
          id?: string
          last_name?: string
          medicaid_id?: string | null
          notes?: string | null
          nurse_visit_due_date?: string | null
          payer_other?: string | null
          payer_type?: string
          payer_type_other?: string | null
          payers?: string[]
          phone?: string | null
          requested_schedule?: Json
          requested_schedule_notes?: string | null
          state?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      conversation_participants: {
        Row: {
          conversation_id: string
          id: string
          joined_at: string
          last_read_at: string | null
          participant_id: string
          participant_name: string
          participant_type: string
          user_id: string
        }
        Insert: {
          conversation_id: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          participant_id: string
          participant_name: string
          participant_type: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          participant_id?: string
          participant_name?: string
          participant_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string
          id: string
          title: string | null
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          title?: string | null
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      evv_corrections: {
        Row: {
          ai_note: Json | null
          appointment_id: string | null
          created_at: string
          created_by: string
          exception_type: string
          id: string
        }
        Insert: {
          ai_note?: Json | null
          appointment_id?: string | null
          created_at?: string
          created_by?: string
          exception_type: string
          id?: string
        }
        Update: {
          ai_note?: Json | null
          appointment_id?: string | null
          created_at?: string
          created_by?: string
          exception_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evv_corrections_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      form_signatures: {
        Row: {
          created_at: string
          id: string
          ip_address: string | null
          signature_data: string | null
          signed_at: string | null
          signer_email: string | null
          signer_id: string | null
          signer_name: string
          signer_type: string
          signing_method: string | null
          status: string
          submission_id: string
          token: string | null
          token_expires_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          ip_address?: string | null
          signature_data?: string | null
          signed_at?: string | null
          signer_email?: string | null
          signer_id?: string | null
          signer_name: string
          signer_type: string
          signing_method?: string | null
          status?: string
          submission_id: string
          token?: string | null
          token_expires_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          ip_address?: string | null
          signature_data?: string | null
          signed_at?: string | null
          signer_email?: string | null
          signer_id?: string | null
          signer_name?: string
          signer_type?: string
          signing_method?: string | null
          status?: string
          submission_id?: string
          token?: string | null
          token_expires_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "form_signatures_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      form_submissions: {
        Row: {
          client_id: string
          completed_at: string | null
          created_at: string
          form_data: Json
          id: string
          status: string
          submitted_at: string | null
          template_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          client_id: string
          completed_at?: string | null
          created_at?: string
          form_data?: Json
          id?: string
          status?: string
          submitted_at?: string | null
          template_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string
          completed_at?: string | null
          created_at?: string
          form_data?: Json
          id?: string
          status?: string
          submitted_at?: string | null
          template_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "form_submissions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_submissions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      form_templates: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          fields: Json
          id: string
          is_active: boolean | null
          name: string
          template_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          fields?: Json
          id?: string
          is_active?: boolean | null
          name: string
          template_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          fields?: Json
          id?: string
          is_active?: boolean | null
          name?: string
          template_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      generated_policies: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          content: string
          created_at: string
          id: string
          regulation_id: string
          status: string
          title: string
          updated_at: string
          user_id: string
          version: number | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          content: string
          created_at?: string
          id?: string
          regulation_id: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
          version?: number | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string
          created_at?: string
          id?: string
          regulation_id?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "generated_policies_regulation_id_fkey"
            columns: ["regulation_id"]
            isOneToOne: false
            referencedRelation: "state_regulations"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_assignments: {
        Row: {
          assigned_by: string | null
          attempts: number
          caregiver_id: string
          certificate_url: string | null
          completed_at: string | null
          course_id: string
          created_at: string
          due_date: string | null
          id: string
          notification_sent_at: string | null
          progress_percentage: number
          score: number | null
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assigned_by?: string | null
          attempts?: number
          caregiver_id: string
          certificate_url?: string | null
          completed_at?: string | null
          course_id: string
          created_at?: string
          due_date?: string | null
          id?: string
          notification_sent_at?: string | null
          progress_percentage?: number
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          attempts?: number
          caregiver_id?: string
          certificate_url?: string | null
          completed_at?: string | null
          course_id?: string
          created_at?: string
          due_date?: string | null
          id?: string
          notification_sent_at?: string | null
          progress_percentage?: number
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_assignments_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_assignments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lms_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_courses: {
        Row: {
          category: string | null
          content_body: string | null
          content_type: string
          content_url: string | null
          created_at: string
          description: string | null
          duration_minutes: number | null
          id: string
          is_active: boolean
          is_required: boolean
          max_attempts: number | null
          passing_score: number | null
          required_for_role: string | null
          session_number: number | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: string | null
          content_body?: string | null
          content_type?: string
          content_url?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean
          is_required?: boolean
          max_attempts?: number | null
          passing_score?: number | null
          required_for_role?: string | null
          session_number?: number | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          content_body?: string | null
          content_type?: string
          content_url?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean
          is_required?: boolean
          max_attempts?: number | null
          passing_score?: number | null
          required_for_role?: string | null
          session_number?: number | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lms_policies: {
        Row: {
          category: string | null
          content: string
          created_at: string
          description: string | null
          effective_date: string
          id: string
          is_active: boolean
          requires_acknowledgment: boolean
          title: string
          updated_at: string
          user_id: string
          version: number
        }
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          description?: string | null
          effective_date?: string
          id?: string
          is_active?: boolean
          requires_acknowledgment?: boolean
          title: string
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          description?: string | null
          effective_date?: string
          id?: string
          is_active?: boolean
          requires_acknowledgment?: boolean
          title?: string
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: []
      }
      lms_policy_acknowledgments: {
        Row: {
          acknowledged_at: string
          caregiver_id: string
          created_at: string
          id: string
          ip_address: string | null
          notes: string | null
          policy_id: string
          user_id: string
        }
        Insert: {
          acknowledged_at?: string
          caregiver_id: string
          created_at?: string
          id?: string
          ip_address?: string | null
          notes?: string | null
          policy_id: string
          user_id: string
        }
        Update: {
          acknowledged_at?: string
          caregiver_id?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          notes?: string | null
          policy_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_policy_acknowledgments_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_policy_acknowledgments_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "lms_policies"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_quiz_attempts: {
        Row: {
          answers: Json
          assignment_id: string
          attempt_number: number
          attempted_at: string
          caregiver_id: string
          course_id: string
          created_at: string
          id: string
          passed: boolean
          passing_score: number
          score: number
          user_id: string
        }
        Insert: {
          answers?: Json
          assignment_id: string
          attempt_number: number
          attempted_at?: string
          caregiver_id: string
          course_id: string
          created_at?: string
          id?: string
          passed: boolean
          passing_score: number
          score: number
          user_id: string
        }
        Update: {
          answers?: Json
          assignment_id?: string
          attempt_number?: number
          attempted_at?: string
          caregiver_id?: string
          course_id?: string
          created_at?: string
          id?: string
          passed?: boolean
          passing_score?: number
          score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_quiz_attempts_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "lms_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_quiz_attempts_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_quiz_attempts_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lms_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_quiz_drafts: {
        Row: {
          answers: Json
          assignment_id: string
          attempt_count: number
          caregiver_id: string
          created_at: string
          updated_at: string
          user_id: string
        }
        Insert: {
          answers?: Json
          assignment_id: string
          attempt_count?: number
          caregiver_id: string
          created_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answers?: Json
          assignment_id?: string
          attempt_count?: number
          caregiver_id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_quiz_drafts_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: true
            referencedRelation: "lms_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_quiz_drafts_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_quiz_questions: {
        Row: {
          correct_answer: string
          course_id: string
          created_at: string
          id: string
          options: Json
          points: number
          question_text: string
          question_type: string
          rationale: string | null
          sort_order: number
          user_id: string
        }
        Insert: {
          correct_answer: string
          course_id: string
          created_at?: string
          id?: string
          options?: Json
          points?: number
          question_text: string
          question_type?: string
          rationale?: string | null
          sort_order?: number
          user_id: string
        }
        Update: {
          correct_answer?: string
          course_id?: string
          created_at?: string
          id?: string
          options?: Json
          points?: number
          question_text?: string
          question_type?: string
          rationale?: string | null
          sort_order?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_quiz_questions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lms_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_quiz_resets: {
        Row: {
          assignment_id: string
          attempts_before: number
          caregiver_id: string
          course_id: string
          created_at: string
          failed_attempts_before: number
          id: string
          reset_by: string
          reset_by_name: string
        }
        Insert: {
          assignment_id: string
          attempts_before: number
          caregiver_id: string
          course_id: string
          created_at?: string
          failed_attempts_before: number
          id?: string
          reset_by: string
          reset_by_name: string
        }
        Update: {
          assignment_id?: string
          attempts_before?: number
          caregiver_id?: string
          course_id?: string
          created_at?: string
          failed_attempts_before?: number
          id?: string
          reset_by?: string
          reset_by_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_quiz_resets_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "lms_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_quiz_resets_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_quiz_resets_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lms_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_session_videos: {
        Row: {
          course_id: string
          created_at: string
          id: string
          provider: string
          updated_at: string
          updated_by: string | null
          video_id: string
          video_url: string
        }
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          provider?: string
          updated_at?: string
          updated_by?: string | null
          video_id: string
          video_url: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          provider?: string
          updated_at?: string
          updated_by?: string | null
          video_id?: string
          video_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "lms_session_videos_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: true
            referencedRelation: "lms_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_video_progress: {
        Row: {
          assignment_id: string
          caregiver_id: string
          course_id: string
          created_at: string
          duration_seconds: number
          id: string
          last_position_saved_at: string | null
          last_position_seconds: number
          percent_complete: number
          updated_at: string
          user_id: string
          video_completed_at: string | null
          watched_seconds: number
        }
        Insert: {
          assignment_id: string
          caregiver_id: string
          course_id: string
          created_at?: string
          duration_seconds?: number
          id?: string
          last_position_saved_at?: string | null
          last_position_seconds?: number
          percent_complete?: number
          updated_at?: string
          user_id: string
          video_completed_at?: string | null
          watched_seconds?: number
        }
        Update: {
          assignment_id?: string
          caregiver_id?: string
          course_id?: string
          created_at?: string
          duration_seconds?: number
          id?: string
          last_position_saved_at?: string | null
          last_position_seconds?: number
          percent_complete?: number
          updated_at?: string
          user_id?: string
          video_completed_at?: string | null
          watched_seconds?: number
        }
        Relationships: [
          {
            foreignKeyName: "lms_video_progress_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: true
            referencedRelation: "lms_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_video_progress_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lms_video_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lms_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_history: {
        Row: {
          client_id: string
          condition_name: string
          created_at: string
          diagnosis_date: string | null
          id: string
          is_current: boolean | null
          notes: string | null
          severity: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          client_id: string
          condition_name: string
          created_at?: string
          diagnosis_date?: string | null
          id?: string
          is_current?: boolean | null
          notes?: string | null
          severity?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string
          condition_name?: string
          created_at?: string
          diagnosis_date?: string | null
          id?: string
          is_current?: boolean | null
          notes?: string | null
          severity?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "medical_history_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          is_read: boolean
          message_type: string
          sender_id: string
          sender_name: string
          sender_type: string
          user_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          is_read?: boolean
          message_type?: string
          sender_id: string
          sender_name: string
          sender_type: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          is_read?: boolean
          message_type?: string
          sender_id?: string
          sender_name?: string
          sender_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_calendar_assignments: {
        Row: {
          attendant_care_hours: number
          caregiver_id: string
          client_id: string
          created_at: string
          id: string
          is_active: boolean
          is_archoices: boolean
          personal_care_hours: number
          standard_hours: number
          updated_at: string
          user_id: string
        }
        Insert: {
          attendant_care_hours?: number
          caregiver_id: string
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_archoices?: boolean
          personal_care_hours?: number
          standard_hours?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          attendant_care_hours?: number
          caregiver_id?: string
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_archoices?: boolean
          personal_care_hours?: number
          standard_hours?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "monthly_calendar_assignments_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "monthly_calendar_assignments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_calendars: {
        Row: {
          assignment_id: string
          created_at: string
          generated_at: string
          id: string
          month: number
          schedule_data: Json
          total_hours: number
          user_id: string
          year: number
        }
        Insert: {
          assignment_id: string
          created_at?: string
          generated_at?: string
          id?: string
          month: number
          schedule_data?: Json
          total_hours?: number
          user_id: string
          year: number
        }
        Update: {
          assignment_id?: string
          created_at?: string
          generated_at?: string
          id?: string
          month?: number
          schedule_data?: Json
          total_hours?: number
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "monthly_calendars_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "monthly_calendar_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          assessment_expiry_alerts: boolean
          created_at: string
          credential_expiry_alerts: boolean | null
          days_before_expiry: number
          email_enabled: boolean
          handoff_alerts: boolean
          id: string
          nurse_id: string | null
          sms_enabled: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          assessment_expiry_alerts?: boolean
          created_at?: string
          credential_expiry_alerts?: boolean | null
          days_before_expiry?: number
          email_enabled?: boolean
          handoff_alerts?: boolean
          id?: string
          nurse_id?: string | null
          sms_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_expiry_alerts?: boolean
          created_at?: string
          credential_expiry_alerts?: boolean | null
          days_before_expiry?: number
          email_enabled?: boolean
          handoff_alerts?: boolean
          id?: string
          nurse_id?: string | null
          sms_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_preferences_nurse_id_fkey"
            columns: ["nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          email_sent: boolean | null
          email_sent_at: string | null
          error_message: string | null
          id: string
          message: string
          notification_type: string
          recipient_email: string | null
          recipient_nurse_id: string | null
          recipient_phone: string | null
          related_id: string | null
          sms_sent: boolean | null
          sms_sent_at: string | null
          subject: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email_sent?: boolean | null
          email_sent_at?: string | null
          error_message?: string | null
          id?: string
          message: string
          notification_type: string
          recipient_email?: string | null
          recipient_nurse_id?: string | null
          recipient_phone?: string | null
          related_id?: string | null
          sms_sent?: boolean | null
          sms_sent_at?: string | null
          subject: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_sent?: boolean | null
          email_sent_at?: string | null
          error_message?: string | null
          id?: string
          message?: string
          notification_type?: string
          recipient_email?: string | null
          recipient_nurse_id?: string | null
          recipient_phone?: string | null
          related_id?: string | null
          sms_sent?: boolean | null
          sms_sent_at?: string | null
          subject?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_recipient_nurse_id_fkey"
            columns: ["recipient_nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
        ]
      }
      nurse_assessments: {
        Row: {
          assessment_type: string
          assigned_nurse_id: string | null
          claimed_at: string | null
          client_id: string
          completed_at: string | null
          created_at: string
          created_notification_sent_at: string | null
          due_date: string
          id: string
          notes: string | null
          previous_scheduled_date: string | null
          previous_scheduled_time: string | null
          reminder_14_sent_at: string | null
          reminder_7_sent_at: string | null
          reschedule_count: number
          rescheduled_at: string | null
          scheduled_date: string | null
          scheduled_time: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assessment_type?: string
          assigned_nurse_id?: string | null
          claimed_at?: string | null
          client_id: string
          completed_at?: string | null
          created_at?: string
          created_notification_sent_at?: string | null
          due_date: string
          id?: string
          notes?: string | null
          previous_scheduled_date?: string | null
          previous_scheduled_time?: string | null
          reminder_14_sent_at?: string | null
          reminder_7_sent_at?: string | null
          reschedule_count?: number
          rescheduled_at?: string | null
          scheduled_date?: string | null
          scheduled_time?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_type?: string
          assigned_nurse_id?: string | null
          claimed_at?: string | null
          client_id?: string
          completed_at?: string | null
          created_at?: string
          created_notification_sent_at?: string | null
          due_date?: string
          id?: string
          notes?: string | null
          previous_scheduled_date?: string | null
          previous_scheduled_time?: string | null
          reminder_14_sent_at?: string | null
          reminder_7_sent_at?: string | null
          reschedule_count?: number
          rescheduled_at?: string | null
          scheduled_date?: string | null
          scheduled_time?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nurse_assessments_assigned_nurse_id_fkey"
            columns: ["assigned_nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nurse_assessments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      nurse_credentials: {
        Row: {
          created_at: string
          credential_name: string
          credential_number: string | null
          credential_type: string
          document_url: string | null
          expiry_date: string | null
          id: string
          issue_date: string | null
          issuing_organization: string | null
          notes: string | null
          nurse_id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          credential_name: string
          credential_number?: string | null
          credential_type: string
          document_url?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_organization?: string | null
          notes?: string | null
          nurse_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credential_name?: string
          credential_number?: string | null
          credential_type?: string
          document_url?: string | null
          expiry_date?: string | null
          id?: string
          issue_date?: string | null
          issuing_organization?: string | null
          notes?: string | null
          nurse_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nurse_credentials_nurse_id_fkey"
            columns: ["nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
        ]
      }
      nurse_visit_forms: {
        Row: {
          amendment_reason: string | null
          amends_form_id: string | null
          client_id: string
          client_signature_exception_reason: string | null
          client_signature_status: string
          content_hash: string | null
          created_at: string
          form_data: Json
          id: string
          last_autosaved_at: string | null
          nurse_assessment_id: string
          nurse_id: string | null
          signed_at: string | null
          status: string
          updated_at: string
          user_id: string
          version: number
        }
        Insert: {
          amendment_reason?: string | null
          amends_form_id?: string | null
          client_id: string
          client_signature_exception_reason?: string | null
          client_signature_status?: string
          content_hash?: string | null
          created_at?: string
          form_data?: Json
          id?: string
          last_autosaved_at?: string | null
          nurse_assessment_id: string
          nurse_id?: string | null
          signed_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          amendment_reason?: string | null
          amends_form_id?: string | null
          client_id?: string
          client_signature_exception_reason?: string | null
          client_signature_status?: string
          content_hash?: string | null
          created_at?: string
          form_data?: Json
          id?: string
          last_autosaved_at?: string | null
          nurse_assessment_id?: string
          nurse_id?: string | null
          signed_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "nurse_visit_forms_amends_form_id_fkey"
            columns: ["amends_form_id"]
            isOneToOne: false
            referencedRelation: "nurse_visit_forms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nurse_visit_forms_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nurse_visit_forms_nurse_assessment_id_fkey"
            columns: ["nurse_assessment_id"]
            isOneToOne: false
            referencedRelation: "nurse_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nurse_visit_forms_nurse_id_fkey"
            columns: ["nurse_id"]
            isOneToOne: false
            referencedRelation: "nurses"
            referencedColumns: ["id"]
          },
        ]
      }
      nurse_visit_signatures: {
        Row: {
          attestation_text: string
          captured_by_user_id: string | null
          content_hash: string | null
          content_snapshot: Json
          created_at: string
          form_id: string
          id: string
          ip_address: string | null
          signature_data: string
          signature_slot: string
          signed_at: string
          signer_name: string
          signer_relationship: string | null
          signer_role_description: string | null
          signer_type: string
          signer_user_id: string | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          attestation_text: string
          captured_by_user_id?: string | null
          content_hash?: string | null
          content_snapshot?: Json
          created_at?: string
          form_id: string
          id?: string
          ip_address?: string | null
          signature_data: string
          signature_slot: string
          signed_at?: string
          signer_name: string
          signer_relationship?: string | null
          signer_role_description?: string | null
          signer_type: string
          signer_user_id?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          attestation_text?: string
          captured_by_user_id?: string | null
          content_hash?: string | null
          content_snapshot?: Json
          created_at?: string
          form_id?: string
          id?: string
          ip_address?: string | null
          signature_data?: string
          signature_slot?: string
          signed_at?: string
          signer_name?: string
          signer_relationship?: string | null
          signer_role_description?: string | null
          signer_type?: string
          signer_user_id?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nurse_visit_signatures_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "nurse_visit_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      nurses: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          email: string | null
          first_name: string
          hourly_rate: number | null
          id: string
          is_test_record: boolean
          last_name: string
          license_expiry: string | null
          license_number: string | null
          license_state: string | null
          notes: string | null
          phone: string | null
          receives_618_notifications: boolean
          specializations: string[] | null
          state: string | null
          status: string
          updated_at: string
          user_id: string
          zip_code: string | null
        }
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          first_name: string
          hourly_rate?: number | null
          id?: string
          is_test_record?: boolean
          last_name: string
          license_expiry?: string | null
          license_number?: string | null
          license_state?: string | null
          notes?: string | null
          phone?: string | null
          receives_618_notifications?: boolean
          specializations?: string[] | null
          state?: string | null
          status?: string
          updated_at?: string
          user_id: string
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          first_name?: string
          hourly_rate?: number | null
          id?: string
          is_test_record?: boolean
          last_name?: string
          license_expiry?: string | null
          license_number?: string | null
          license_state?: string | null
          notes?: string | null
          phone?: string | null
          receives_618_notifications?: boolean
          specializations?: string[] | null
          state?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      orientation_modules: {
        Row: {
          audio_url: string | null
          content: string
          created_at: string
          id: string
          section_number: number
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          audio_url?: string | null
          content: string
          created_at?: string
          id?: string
          section_number: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          audio_url?: string | null
          content?: string
          created_at?: string
          id?: string
          section_number?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      orientation_progress: {
        Row: {
          caregiver_id: string
          completed_at: string | null
          confirmed_at: string | null
          created_at: string
          current_section: number
          id: string
          quiz_scores: Json
          sections_completed: Json
          signature_data: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          caregiver_id: string
          completed_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          current_section?: number
          id?: string
          quiz_scores?: Json
          sections_completed?: Json
          signature_data?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          caregiver_id?: string
          completed_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          current_section?: number
          id?: string
          quiz_scores?: Json
          sections_completed?: Json
          signature_data?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orientation_progress_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      orientation_quizzes: {
        Row: {
          correct_answer: string
          created_at: string
          id: string
          options: Json
          points: number
          question_text: string
          section_number: number
          sort_order: number
          updated_at: string
          user_id: string
        }
        Insert: {
          correct_answer: string
          created_at?: string
          id?: string
          options?: Json
          points?: number
          question_text: string
          section_number: number
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          correct_answer?: string
          created_at?: string
          id?: string
          options?: Json
          points?: number
          question_text?: string
          section_number?: number
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      state_regulations: {
        Row: {
          category: string | null
          created_at: string
          effective_date: string | null
          id: string
          is_predefined: boolean | null
          regulation_code: string | null
          regulation_description: string | null
          regulation_name: string
          source_url: string | null
          state: string
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          effective_date?: string | null
          id?: string
          is_predefined?: boolean | null
          regulation_code?: string | null
          regulation_description?: string | null
          regulation_name: string
          source_url?: string | null
          state: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          effective_date?: string | null
          id?: string
          is_predefined?: boolean | null
          regulation_code?: string | null
          regulation_description?: string | null
          regulation_name?: string
          source_url?: string | null
          state?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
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
    }
    Views: {
      caregiver_onboarding_summary: {
        Row: {
          archived_at: string | null
          caregiver_id: string | null
          completed_steps: number | null
          id: string | null
          onboarding_required: boolean | null
          status: string | null
          total_steps: number | null
        }
        Relationships: [
          {
            foreignKeyName: "caregiver_onboarding_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: true
            referencedRelation: "caregivers"
            referencedColumns: ["id"]
          },
        ]
      }
      orientation_quizzes_public: {
        Row: {
          created_at: string | null
          id: string | null
          options: Json | null
          points: number | null
          question_text: string | null
          section_number: number | null
          sort_order: number | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string | null
          options?: Json | null
          points?: number | null
          question_text?: string | null
          section_number?: number | null
          sort_order?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string | null
          options?: Json | null
          points?: number | null
          question_text?: string | null
          section_number?: number | null
          sort_order?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      acknowledge_onboarding_policy: {
        Args: { p_policy_id: string }
        Returns: boolean
      }
      add_618_signature:
        | {
            Args: {
              p_attestation_text: string
              p_form_id: string
              p_relationship?: string
              p_role_description?: string
              p_signature_data: string
              p_signature_slot: string
              p_signer_name: string
              p_signer_type: string
            }
            Returns: string
          }
        | {
            Args: {
              p_attestation_text: string
              p_form_id: string
              p_relationship?: string
              p_role_description?: string
              p_signature_data: string
              p_signer_name: string
              p_signer_type: string
            }
            Returns: string
          }
      add_nurse_visit_signature: {
        Args: {
          p_attestation_text: string
          p_form_id: string
          p_relationship?: string
          p_role_description?: string
          p_signature_data: string
          p_signature_slot: string
          p_signer_name: string
          p_signer_type: string
        }
        Returns: string
      }
      admin_caregiver_access: {
        Args: { p_caregiver_id?: string }
        Returns: Json
      }
      admin_caregiver_onboarding: {
        Args: { p_caregiver_id: string }
        Returns: Json
      }
      admin_caregiver_progress: { Args: never; Returns: Json }
      admin_quiz_reset_status: {
        Args: { p_caregiver_id?: string }
        Returns: {
          assignment_id: string
          assignment_status: string
          attempts_since_reset: number
          caregiver_id: string
          course_id: string
          failed_since_reset: number
          last_reset_at: string
          max_attempts: number
          needs_reset: boolean
          session_number: number
          session_title: string
          total_attempts: number
        }[]
      }
      archive_caregiver_document: {
        Args: { p_actor_id: string; p_document_id: string }
        Returns: boolean
      }
      archive_caregiver_onboarding: {
        Args: { p_onboarding_id: string }
        Returns: boolean
      }
      assign_training_sessions: {
        Args: { p_assigned_by: string; p_caregiver_id: string }
        Returns: number
      }
      caregiver_access_snapshot: {
        Args: { p_actor_id: string; p_caregiver_id: string }
        Returns: Json
      }
      caregiver_progress_data: { Args: never; Returns: Json }
      caregiver_progress_excluded: {
        Args: { p_email: string; p_name: string }
        Returns: boolean
      }
      change_caregiver_onboarding_step: {
        Args: {
          p_admin_note?: string
          p_no_certificate?: boolean
          p_sent_back_reason?: string
          p_status: string
          p_step_id: string
        }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          certificate_name: string | null
          file_paths: string[]
          id: string
          no_certificate: boolean
          onboarding_id: string
          sent_back_at: string | null
          sent_back_reason: string | null
          status: string
          step_key: string
          step_label: string
          step_number: number
          submitted_at: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "caregiver_onboarding_steps"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      claim_nurse_assessment: {
        Args: {
          p_assessment_id: string
          p_scheduled_date: string
          p_scheduled_time: string
        }
        Returns: Json
      }
      client_record_is_test: { Args: { p_id: string }; Returns: boolean }
      complete_618_form: { Args: { p_form_id: string }; Returns: Json }
      complete_nurse_assessment: {
        Args: { p_assessment_id: string; p_notes?: string }
        Returns: boolean
      }
      complete_nurse_visit_form: { Args: { p_form_id: string }; Returns: Json }
      compute_618_content_hash: { Args: { p_form_id: string }; Returns: string }
      compute_nurse_visit_content_hash: {
        Args: { p_form_id: string }
        Returns: string
      }
      connect_training_caregiver: {
        Args: { p_caregiver_id: string; p_email: string; p_user_id: string }
        Returns: boolean
      }
      current_nurse_id: { Args: never; Returns: string }
      decrypt_ssn: { Args: { encrypted_ssn: string }; Returns: string }
      encrypt_ssn: { Args: { plain_ssn: string }; Returns: string }
      encrypt_ssn_for_caregiver: {
        Args: { p_caregiver_id: string; p_ssn: string }
        Returns: undefined
      }
      fail_caregiver_email_repair: {
        Args: { p_actor_id: string; p_detail: string; p_request_id: string }
        Returns: boolean
      }
      finish_caregiver_access: {
        Args: {
          p_account_id: string
          p_actor_id: string
          p_caregiver_id: string
          p_email: string
          p_request_id: string
        }
        Returns: Json
      }
      finish_caregiver_email_repair: {
        Args: { p_actor_id: string; p_request_id: string }
        Returns: Json
      }
      form_618_signatures_complete: {
        Args: { p_form_id: string }
        Returns: boolean
      }
      get_caregiver_ssn_masked: {
        Args: { p_caregiver_id: string }
        Returns: string
      }
      get_in_service_program_start: { Args: never; Returns: string }
      get_masked_ssn: { Args: { encrypted_ssn: string }; Returns: string }
      get_session_video: {
        Args: { p_assignment_id: string }
        Returns: {
          provider: string
          video_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      initialize_caregiver_onboarding: {
        Args: { p_caregiver_id: string }
        Returns: string
      }
      is_onboarding_caregiver: {
        Args: { p_caregiver_id: string }
        Returns: boolean
      }
      is_operational_client: { Args: { p_id: string }; Returns: boolean }
      lookup_training_caregiver: { Args: { p_email: string }; Returns: Json }
      nurse_assessment_detail: {
        Args: { p_assessment_id: string }
        Returns: {
          assessment_type: string
          claimed_by_name: string
          client_name: string
          due_date: string
          form_618_expiration_date: string
          id: string
          is_mine: boolean
          notes: string
          previous_scheduled_date: string
          previous_scheduled_time: string
          reschedule_count: number
          rescheduled_at: string
          scheduled_date: string
          scheduled_time: string
          status: string
        }[]
      }
      nurse_needs_618_defaults: { Args: never; Returns: boolean }
      nurse_visible_assessments: {
        Args: never
        Returns: {
          assessment_type: string
          client_name: string
          due_date: string
          form_618_expiration_date: string
          id: string
          is_mine: boolean
          notes: string
          scheduled_date: string
          scheduled_time: string
          status: string
        }[]
      }
      nurse_visit_form_problems: {
        Args: { p_form_id: string }
        Returns: string[]
      }
      nurse_visit_signatures_complete: {
        Args: { p_form_id: string }
        Returns: boolean
      }
      onboarding_actor_name: { Args: { p_actor: string }; Returns: string }
      open_training_session: {
        Args: { p_session_number: number }
        Returns: string
      }
      prepare_caregiver_email_repair: {
        Args: {
          p_action: string
          p_actor_id: string
          p_caregiver_id: string
          p_email: string
          p_name: string
          p_old_email: string
          p_request_id: string
        }
        Returns: Json
      }
      record_caregiver_access_event: {
        Args: {
          p_actor_id: string
          p_caregiver_id: string
          p_detail?: string
          p_email: string
          p_event: string
          p_request_id: string
        }
        Returns: boolean
      }
      record_caregiver_sign_in: { Args: never; Returns: undefined }
      refresh_client_authorization_assessment: {
        Args: { cid: string }
        Returns: undefined
      }
      refresh_my_onboarding_receipts: { Args: never; Returns: boolean }
      register_caregiver_document: {
        Args: {
          p_actor_id: string
          p_caregiver_id: string
          p_document_id: string
          p_file_name: string
          p_file_size: number
          p_mime_type: string
          p_object_path: string
          p_step_id: string
        }
        Returns: {
          archived_at: string | null
          caregiver_id: string
          file_name: string
          file_size: number
          id: string
          mime_type: string
          object_path: string
          step_id: string
          uploaded_at: string
          uploaded_by: string
        }
        SetofOptions: {
          from: "*"
          to: "caregiver_documents"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      replace_caregiver_document: {
        Args: {
          p_actor_id: string
          p_file_name: string
          p_file_size: number
          p_mime_type: string
          p_new_document_id: string
          p_note: string
          p_object_path: string
          p_old_document_id: string
        }
        Returns: {
          archived_at: string | null
          caregiver_id: string
          file_name: string
          file_size: number
          id: string
          mime_type: string
          object_path: string
          step_id: string
          uploaded_at: string
          uploaded_by: string
        }
        SetofOptions: {
          from: "*"
          to: "caregiver_documents"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reschedule_nurse_assessment: {
        Args: {
          p_assessment_id: string
          p_scheduled_date: string
          p_scheduled_time: string
        }
        Returns: Json
      }
      reset_nurse_visit_form: { Args: { p_form_id: string }; Returns: Json }
      reset_training_quiz: {
        Args: { p_assignment_id: string }
        Returns: {
          assignment_id: string
          attempts_before: number
          caregiver_id: string
          course_id: string
          created_at: string
          failed_attempts_before: number
          id: string
          reset_by: string
          reset_by_name: string
        }
        SetofOptions: {
          from: "*"
          to: "lms_quiz_resets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      review_caregiver_onboarding: {
        Args: {
          p_action: string
          p_credential?: Json
          p_note?: string
          p_original_seen_date?: string
          p_step_id: string
        }
        Returns: boolean
      }
      save_office_onboarding: {
        Args: {
          p_check_date?: string
          p_note?: string
          p_step_id: string
          p_tmu_expiration_date?: string
        }
        Returns: boolean
      }
      save_onboarding_certificate: {
        Args: { p_name: string; p_no_certificate: boolean }
        Returns: boolean
      }
      save_onboarding_contact: { Args: { p_contact: Json }; Returns: boolean }
      save_training_quiz_draft: {
        Args: {
          p_answer?: string
          p_assignment_id: string
          p_attempt_count: number
          p_question_id?: string
        }
        Returns: {
          answers: Json
          assignment_id: string
          attempt_count: number
          caregiver_id: string
          created_at: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "lms_quiz_drafts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      save_training_video_progress: {
        Args: {
          p_assignment_id: string
          p_duration: number
          p_position: number
          p_recorded_at: string
          p_watched: number
        }
        Returns: {
          assignment_id: string
          caregiver_id: string
          course_id: string
          created_at: string
          duration_seconds: number
          id: string
          last_position_saved_at: string | null
          last_position_seconds: number
          percent_complete: number
          updated_at: string
          user_id: string
          video_completed_at: string | null
          watched_seconds: number
        }
        SetofOptions: {
          from: "*"
          to: "lms_video_progress"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      set_caregiver_onboarding_required: {
        Args: { p_caregiver_id: string; p_required: boolean }
        Returns: boolean
      }
      start_618_form: { Args: { p_assessment_id: string }; Returns: string }
      start_nurse_visit_form: {
        Args: { p_assessment_id: string }
        Returns: string
      }
      submit_onboarding_application: { Args: never; Returns: boolean }
      submit_onboarding_policy_signoffs: { Args: never; Returns: boolean }
      training_quiz_attempt_state: {
        Args: { p_assignment_id: string }
        Returns: {
          attempts_since_reset: number
          failed_since_reset: number
          last_reset_at: string
          total_attempts: number
        }[]
      }
      training_quiz_needs_reset: {
        Args: {
          p_attempts_since: number
          p_failed_since: number
          p_max_attempts: number
          p_status: string
        }
        Returns: boolean
      }
      use_caregiver_sign_in_email: {
        Args: {
          p_account_email: string
          p_actor_id: string
          p_caregiver_id: string
          p_email: string
          p_name: string
          p_request_id: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user" | "caregiver" | "nurse"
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
      app_role: ["admin", "user", "caregiver", "nurse"],
    },
  },
} as const
