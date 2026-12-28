# ERD Cơ sở dữ liệu — Luyện thi TOEIC cùng Dương Đây Rồi!

Chi tiết SQL đầy đủ nằm tại `supabase/schema.sql` (chạy trên PostgreSQL / Supabase).

```mermaid
erDiagram
    ROLES ||--o{ USER_ROLES : grants
    PROFILES ||--o{ USER_ROLES : has
    PROFILES ||--|| USER_SETTINGS : configures
    PROFILES ||--|| USER_GOALS : targets
    PROFILES ||--|| USER_PROGRESS : tracks
    PROFILES ||--o{ USER_VOCABULARY : owns
    VOCABULARY_TOPICS ||--o{ VOCABULARY : groups
    VOCABULARY ||--o{ USER_VOCABULARY : saved_as
    USER_VOCABULARY ||--o{ VOCABULARY_REVIEWS : reviewed_in
    DICTATION_LESSONS ||--o{ DICTATION_SENTENCES : contains
    PROFILES ||--o{ DICTATION_ATTEMPTS : submits
    DICTATION_SENTENCES ||--o{ DICTATION_ATTEMPTS : graded_on
    QUESTION_GROUPS ||--o{ QUESTIONS : bundles
    QUESTIONS ||--o{ QUESTION_OPTIONS : has
    QUESTIONS ||--|| QUESTION_EXPLANATIONS : explained_by
    EXAMS ||--o{ EXAM_QUESTIONS : includes
    PROFILES ||--o{ EXAM_ATTEMPTS : takes
    EXAM_ATTEMPTS ||--o{ EXAM_ANSWERS : records
    PROFILES ||--o{ ERROR_NOTEBOOK : logs
    PROFILES ||--o{ AI_CONVERSATIONS : chats
    AI_CONVERSATIONS ||--o{ AI_MESSAGES : contains
    MUSIC_GENRES ||--o{ MUSIC_TRACKS : categorizes
    PROFILES ||--o{ AMBIENT_PRESETS : saves
    PROFILES ||--o{ POMODORO_SESSIONS : completes
    PROFILES ||--o{ USER_TODOS : manages
```

## Bảo mật (Row Level Security)
Mọi bảng dữ liệu cá nhân đều bật RLS và chỉ cho phép `auth.uid() = user_id` (hoặc `public.is_admin()` đối với `profiles` read, `content_reports`, `audit_logs`).
