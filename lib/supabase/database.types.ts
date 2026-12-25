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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      answers: {
        Row: {
          assessment_item_id: string
          attempt_id: string
          id: string
          response: NonNullable<Json>
          revision: number
          saved_at: string
          submitted_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_item_id: string
          attempt_id: string
          id?: string
          response?: NonNullable<Json>
          revision?: number
          saved_at?: string
          submitted_at?: string | null
          workspace_id: string
        }
        Update: {
          assessment_item_id?: string
          attempt_id?: string
          id?: string
          response?: NonNullable<Json>
          revision?: number
          saved_at?: string
          submitted_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "answers_assessment_item_id_workspace_id_fkey"
            columns: ["assessment_item_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessment_items"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "answers_attempt_id_workspace_id_fkey"
            columns: ["attempt_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "attempts"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      assessment_item_options: {
        Row: {
          assessment_item_id: string
          id: string
          label: string
          position: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_item_id: string
          id?: string
          label: string
          position: number
          workspace_id: string
        }
        Update: {
          assessment_item_id?: string
          id?: string
          label?: string
          position?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_item_options_assessment_item_id_workspace_id_fkey"
            columns: ["assessment_item_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessment_items"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      assessment_items: {
        Row: {
          assessment_version_id: string
          created_at: string
          id: string
          is_required: boolean
          marks: number
          position: number
          prompt: string
          question_type: string
          source_question_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_version_id: string
          created_at?: string
          id?: string
          is_required?: boolean
          marks: number
          position: number
          prompt: string
          question_type: string
          source_question_id?: string | null
          workspace_id: string
        }
        Update: {
          assessment_version_id?: string
          created_at?: string
          id?: string
          is_required?: boolean
          marks?: number
          position?: number
          prompt?: string
          question_type?: string
          source_question_id?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_items_assessment_version_id_workspace_id_fkey"
            columns: ["assessment_version_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessment_versions"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "assessment_items_source_question_id_workspace_id_fkey"
            columns: ["source_question_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      assessment_sessions: {
        Row: {
          assessment_id: string
          assessment_version_id: string
          class_id: string | null
          closes_at: string
          created_at: string
          created_by: string
          id: string
          opens_at: string
          status: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          assessment_version_id: string
          class_id?: string | null
          closes_at: string
          created_at?: string
          created_by: string
          id?: string
          opens_at: string
          status?: string
          workspace_id: string
        }
        Update: {
          assessment_id?: string
          assessment_version_id?: string
          class_id?: string | null
          closes_at?: string
          created_at?: string
          created_by?: string
          id?: string
          opens_at?: string
          status?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_sessions_assessment_id_workspace_id_fkey"
            columns: ["assessment_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "assessment_sessions_assessment_version_id_workspace_id_fkey"
            columns: ["assessment_version_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessment_versions"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "assessment_sessions_class_id_workspace_id_fkey"
            columns: ["class_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      assessment_versions: {
        Row: {
          assessment_id: string
          attempt_limit: number
          duration_minutes: number
          id: string
          instructions: string | null
          published_at: string
          published_by: string
          title: string
          version_number: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          attempt_limit: number
          duration_minutes: number
          id?: string
          instructions?: string | null
          published_at?: string
          published_by: string
          title: string
          version_number: number
          workspace_id: string
        }
        Update: {
          assessment_id?: string
          attempt_limit?: number
          duration_minutes?: number
          id?: string
          instructions?: string | null
          published_at?: string
          published_by?: string
          title?: string
          version_number?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_versions_assessment_id_workspace_id_fkey"
            columns: ["assessment_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      assessments: {
        Row: {
          archived_at: string | null
          attempt_limit: number
          class_id: string | null
          created_at: string
          created_by: string
          description: string | null
          duration_minutes: number
          id: string
          instructions: string | null
          status: string
          title: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          attempt_limit?: number
          class_id?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          duration_minutes?: number
          id?: string
          instructions?: string | null
          status?: string
          title: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          attempt_limit?: number
          class_id?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          instructions?: string | null
          status?: string
          title?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_class_id_workspace_id_fkey"
            columns: ["class_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "assessments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      attempts: {
        Row: {
          assessment_id: string
          assessment_version_id: string
          attempt_number: number
          class_id: string | null
          created_at: string
          deadline_at: string
          id: string
          learner_id: string
          receipt_code: string
          session_id: string
          started_at: string
          status: string
          submitted_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          assessment_version_id: string
          attempt_number?: number
          class_id?: string | null
          created_at?: string
          deadline_at: string
          id?: string
          learner_id: string
          receipt_code: string
          session_id: string
          started_at?: string
          status?: string
          submitted_at?: string | null
          workspace_id: string
        }
        Update: {
          assessment_id?: string
          assessment_version_id?: string
          attempt_number?: number
          class_id?: string | null
          created_at?: string
          deadline_at?: string
          id?: string
          learner_id?: string
          receipt_code?: string
          session_id?: string
          started_at?: string
          status?: string
          submitted_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attempts_assessment_id_workspace_id_fkey"
            columns: ["assessment_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "attempts_assessment_version_id_workspace_id_fkey"
            columns: ["assessment_version_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessment_versions"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "attempts_class_id_workspace_id_fkey"
            columns: ["class_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "attempts_session_id_workspace_id_fkey"
            columns: ["session_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessment_sessions"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      audit_events: {
        Row: {
          actor_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string
          event_type: string
          id: string
          metadata: NonNullable<Json>
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          workspace_id: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_events_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      class_members: {
        Row: {
          added_by: string | null
          class_id: string
          created_at: string
          id: string
          status: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          class_id: string
          created_at?: string
          id?: string
          status?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          added_by?: string | null
          class_id?: string
          created_at?: string
          id?: string
          status?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_members_class_id_workspace_id_fkey"
            columns: ["class_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "class_members_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspace_members"
            referencedColumns: ["workspace_id", "user_id"]
          },
        ]
      }
      classes: {
        Row: {
          archived_at: string | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          name: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "classes_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      grades: {
        Row: {
          answer_id: string
          assessment_item_id: string
          attempt_id: string
          created_at: string
          feedback: string | null
          grader_id: string
          id: string
          max_score: number
          revision: number
          score: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          answer_id: string
          assessment_item_id: string
          attempt_id: string
          created_at?: string
          feedback?: string | null
          grader_id: string
          id?: string
          max_score: number
          revision?: number
          score: number
          workspace_id: string
        }
        Update: {
          answer_id?: string
          assessment_item_id?: string
          attempt_id?: string
          created_at?: string
          feedback?: string | null
          grader_id?: string
          id?: string
          max_score?: number
          revision?: number
          score?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "grades_answer_id_workspace_id_fkey"
            columns: ["answer_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "answers"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "grades_assessment_item_id_workspace_id_fkey"
            columns: ["assessment_item_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "assessment_items"
            referencedColumns: ["id", "workspace_id"]
          },
          {
            foreignKeyName: "grades_attempt_id_workspace_id_fkey"
            columns: ["attempt_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "attempts"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_path: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_path?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      question_options: {
        Row: {
          created_at: string
          id: string
          is_correct: boolean
          label: string
          position: number
          question_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_correct?: boolean
          label: string
          position: number
          question_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_correct?: boolean
          label?: string
          position?: number
          question_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_options_question_id_workspace_id_fkey"
            columns: ["question_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      questions: {
        Row: {
          archived_at: string | null
          created_at: string
          created_by: string
          difficulty: string | null
          explanation: string | null
          id: string
          prompt: string
          question_type: string
          tags: string[]
          updated_at: string
          version: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          created_by: string
          difficulty?: string | null
          explanation?: string | null
          id?: string
          prompt: string
          question_type: string
          tags?: string[]
          updated_at?: string
          version?: number
          workspace_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          created_by?: string
          difficulty?: string | null
          explanation?: string | null
          id?: string
          prompt?: string
          question_type?: string
          tags?: string[]
          updated_at?: string
          version?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      result_releases: {
        Row: {
          attempt_id: string
          id: string
          released_at: string
          released_by: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_id: string
          id?: string
          released_at?: string
          released_by: string
          workspace_id: string
        }
        Update: {
          attempt_id?: string
          id?: string
          released_at?: string
          released_by?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "result_releases_attempt_id_workspace_id_fkey"
            columns: ["attempt_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "attempts"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      workspace_members: {
        Row: {
          created_at: string
          id: string
          invited_by: string | null
          joined_at: string | null
          role: string
          status: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          invited_by?: string | null
          joined_at?: string | null
          role: string
          status?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_by?: string | null
          joined_at?: string | null
          role?: string
          status?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          archived_at: string | null
          created_at: string
          created_by: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          created_by: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_workspace: { Args: { workspace_name: string }; Returns: string }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
