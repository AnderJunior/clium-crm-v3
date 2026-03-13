create table public.appointments (
  id uuid not null default gen_random_uuid (),
  title text not null,
  description text null,
  date date not null,
  time time without time zone not null,
  duration integer not null default 60,
  type public.appointment_type not null default 'meeting'::appointment_type,
  contact_id uuid null,
  user_id uuid null,
  status text not null default 'scheduled'::text,
  attendees text[] null default '{}'::text[],
  meeting_url text null,
  metadata jsonb null default '{}'::jsonb,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint appointments_pkey primary key (id),
  constraint appointments_contact_id_fkey foreign KEY (contact_id) references contacts (id) on delete set null
) TABLESPACE pg_default;

create index IF not exists idx_appointments_contact_id on public.appointments using btree (contact_id) TABLESPACE pg_default;

create index IF not exists idx_appointments_user_id on public.appointments using btree (user_id) TABLESPACE pg_default;

create index IF not exists idx_appointments_date on public.appointments using btree (date) TABLESPACE pg_default;

create index IF not exists idx_appointments_status on public.appointments using btree (status) TABLESPACE pg_default;

create index IF not exists idx_appointments_created_at on public.appointments using btree (created_at desc) TABLESPACE pg_default;

create trigger update_appointments_updated_at BEFORE
update on appointments for EACH row
execute FUNCTION update_updated_at_column ();

create table public.contacts (
  id uuid not null default gen_random_uuid (),
  phone_number text not null,
  whatsapp_id text null,
  name text null,
  call_name text null,
  email text null,
  profile_picture_url text null,
  is_business boolean null default false,
  is_blocked boolean null default false,
  blocked_at timestamp with time zone null,
  blocked_reason text null,
  tags text[] null default '{}'::text[],
  notes text null,
  user_id uuid null,
  client_memory jsonb null default '{"last_updated": null, "lead_profile": {"interests": [], "lead_stage": "new", "objections": [], "products_discussed": [], "communication_style": "unknown", "qualification_score": 0}, "sales_intelligence": {"pain_points": [], "next_best_action": "qualify", "budget_indication": "unknown", "decision_timeline": "unknown"}, "interaction_summary": {"response_pattern": "unknown", "last_contact_reason": "", "total_conversations": 0, "preferred_contact_time": "unknown"}, "conversation_history": []}'::jsonb,
  first_contact_date timestamp with time zone not null default now(),
  last_activity timestamp with time zone not null default now(),
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint contacts_pkey primary key (id),
  constraint contacts_phone_number_unique unique (phone_number)
) TABLESPACE pg_default;

create index IF not exists idx_contacts_phone_number on public.contacts using btree (phone_number) TABLESPACE pg_default;

create index IF not exists idx_contacts_whatsapp_id on public.contacts using btree (whatsapp_id) TABLESPACE pg_default;

create index IF not exists idx_contacts_is_blocked on public.contacts using btree (is_blocked) TABLESPACE pg_default;

create index IF not exists idx_contacts_last_activity on public.contacts using btree (last_activity desc) TABLESPACE pg_default;

create index IF not exists idx_contacts_tags on public.contacts using gin (tags) TABLESPACE pg_default;

create index IF not exists idx_contacts_created_at on public.contacts using btree (created_at desc) TABLESPACE pg_default;

create trigger update_contacts_updated_at BEFORE
update on contacts for EACH row
execute FUNCTION update_updated_at_column ();

create view public.contacts_with_stats as
select
  c.id,
  c.phone_number,
  c.whatsapp_id,
  c.name,
  c.call_name,
  c.email,
  c.profile_picture_url,
  c.is_business,
  c.is_blocked,
  c.blocked_at,
  c.blocked_reason,
  c.tags,
  c.notes,
  c.user_id,
  c.client_memory,
  c.first_contact_date,
  c.last_activity,
  c.created_at,
  c.updated_at,
  COALESCE(msg_stats.total_messages, 0::bigint) as total_messages,
  COALESCE(msg_stats.nina_messages, 0::bigint) as nina_messages,
  COALESCE(msg_stats.user_messages, 0::bigint) as user_messages,
  COALESCE(msg_stats.human_messages, 0::bigint) as human_messages
from
  contacts c
  left join (
    select
      conv.contact_id,
      count(m.id) as total_messages,
      count(
        case
          when m.from_type = 'nina'::message_from then 1
          else null::integer
        end
      ) as nina_messages,
      count(
        case
          when m.from_type = 'user'::message_from then 1
          else null::integer
        end
      ) as user_messages,
      count(
        case
          when m.from_type = 'human'::message_from then 1
          else null::integer
        end
      ) as human_messages
    from
      conversations conv
      join messages m on m.conversation_id = conv.id
    group by
      conv.contact_id
  ) msg_stats on msg_stats.contact_id = c.id;

  create table public.conversation_states (
  id uuid not null default gen_random_uuid (),
  conversation_id uuid not null,
  current_state text not null default 'idle'::text,
  last_action text null,
  last_action_at timestamp with time zone null,
  scheduling_context jsonb null default '{}'::jsonb,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint conversation_states_pkey primary key (id),
  constraint conversation_states_conversation_id_key unique (conversation_id),
  constraint conversation_states_conversation_id_fkey foreign KEY (conversation_id) references conversations (id) on delete CASCADE
) TABLESPACE pg_default;

create index IF not exists idx_conversation_states_conversation_id on public.conversation_states using btree (conversation_id) TABLESPACE pg_default;

create index IF not exists idx_conversation_states_current_state on public.conversation_states using btree (current_state) TABLESPACE pg_default;

create trigger update_conversation_states_updated_at BEFORE
update on conversation_states for EACH row
execute FUNCTION update_updated_at_column ();

create table public.conversations (
  id uuid not null default gen_random_uuid (),
  contact_id uuid not null,
  status public.conversation_status not null default 'nina'::conversation_status,
  is_active boolean not null default true,
  assigned_team public.team_assignment null,
  assigned_user_id uuid null,
  user_id uuid null,
  tags text[] null default '{}'::text[],
  nina_context jsonb null default '{}'::jsonb,
  metadata jsonb null default '{}'::jsonb,
  started_at timestamp with time zone not null default now(),
  last_message_at timestamp with time zone not null default now(),
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint conversations_pkey primary key (id),
  constraint conversations_contact_id_fkey foreign KEY (contact_id) references contacts (id) on delete CASCADE
) TABLESPACE pg_default;

create index IF not exists idx_conversations_contact_id on public.conversations using btree (contact_id) TABLESPACE pg_default;

create index IF not exists idx_conversations_status on public.conversations using btree (status) TABLESPACE pg_default;

create index IF not exists idx_conversations_is_active on public.conversations using btree (is_active) TABLESPACE pg_default;

create index IF not exists idx_conversations_last_message_at on public.conversations using btree (last_message_at desc) TABLESPACE pg_default;

create index IF not exists idx_conversations_tags on public.conversations using gin (tags) TABLESPACE pg_default;

create index IF not exists idx_conversations_created_at on public.conversations using btree (created_at desc) TABLESPACE pg_default;

create index IF not exists idx_conversations_user_id on public.conversations using btree (user_id) TABLESPACE pg_default;

create trigger update_conversations_updated_at BEFORE
update on conversations for EACH row
execute FUNCTION update_updated_at_column ();

create table public.message_grouping_queue (
  id uuid not null default gen_random_uuid (),
  whatsapp_message_id text not null,
  phone_number_id text not null,
  message_data jsonb not null,
  contacts_data jsonb null,
  processed boolean not null default false,
  created_at timestamp with time zone not null default now(),
  constraint message_grouping_queue_pkey primary key (id)
) TABLESPACE pg_default;

create index IF not exists idx_message_grouping_queue_processed on public.message_grouping_queue using btree (processed) TABLESPACE pg_default;

create index IF not exists idx_message_grouping_queue_phone_number_id on public.message_grouping_queue using btree (phone_number_id) TABLESPACE pg_default;

create index IF not exists idx_message_grouping_queue_created_at on public.message_grouping_queue using btree (created_at) TABLESPACE pg_default;

create table public.message_processing_queue (
  id uuid not null default gen_random_uuid (),
  whatsapp_message_id text not null,
  phone_number_id text not null,
  raw_data jsonb not null,
  status public.queue_status not null default 'pending'::queue_status,
  priority integer not null default 1,
  retry_count integer not null default 0,
  error_message text null,
  scheduled_for timestamp with time zone null default now(),
  processed_at timestamp with time zone null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint message_processing_queue_pkey primary key (id)
) TABLESPACE pg_default;

create index IF not exists idx_message_processing_queue_status on public.message_processing_queue using btree (status) TABLESPACE pg_default;

create index IF not exists idx_message_processing_queue_scheduled_for on public.message_processing_queue using btree (scheduled_for) TABLESPACE pg_default;

create index IF not exists idx_message_processing_queue_priority on public.message_processing_queue using btree (priority desc) TABLESPACE pg_default;

create trigger update_message_processing_queue_updated_at BEFORE
update on message_processing_queue for EACH row
execute FUNCTION update_updated_at_column ();

create table public.messages (
  id uuid not null default gen_random_uuid (),
  conversation_id uuid not null,
  reply_to_id uuid null,
  whatsapp_message_id text null,
  type public.message_type not null default 'text'::message_type,
  from_type public.message_from not null,
  content text null,
  media_url text null,
  media_type text null,
  status public.message_status not null default 'sent'::message_status,
  processed_by_nina boolean null default false,
  nina_response_time integer null,
  metadata jsonb null default '{}'::jsonb,
  sent_at timestamp with time zone not null default now(),
  delivered_at timestamp with time zone null,
  read_at timestamp with time zone null,
  created_at timestamp with time zone not null default now(),
  constraint messages_pkey primary key (id),
  constraint messages_conversation_id_fkey foreign KEY (conversation_id) references conversations (id) on delete CASCADE,
  constraint messages_reply_to_id_fkey foreign KEY (reply_to_id) references messages (id)
) TABLESPACE pg_default;

create index IF not exists idx_messages_conversation_id on public.messages using btree (conversation_id) TABLESPACE pg_default;

create index IF not exists idx_messages_whatsapp_message_id on public.messages using btree (whatsapp_message_id) TABLESPACE pg_default;

create index IF not exists idx_messages_from_type on public.messages using btree (from_type) TABLESPACE pg_default;

create index IF not exists idx_messages_sent_at on public.messages using btree (sent_at desc) TABLESPACE pg_default;

create index IF not exists idx_messages_status on public.messages using btree (status) TABLESPACE pg_default;

create index IF not exists idx_messages_created_at on public.messages using btree (created_at desc) TABLESPACE pg_default;

create trigger update_conversation_last_message_trigger
after INSERT on messages for EACH row
execute FUNCTION update_conversation_last_message ();

create table public.nina_processing_queue (
  id uuid not null default gen_random_uuid (),
  message_id uuid not null,
  conversation_id uuid not null,
  contact_id uuid not null,
  context_data jsonb null,
  status public.queue_status not null default 'pending'::queue_status,
  priority integer not null default 1,
  retry_count integer not null default 0,
  error_message text null,
  scheduled_for timestamp with time zone null default now(),
  processed_at timestamp with time zone null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint nina_processing_queue_pkey primary key (id)
) TABLESPACE pg_default;

create index IF not exists idx_nina_processing_queue_status on public.nina_processing_queue using btree (status) TABLESPACE pg_default;

create index IF not exists idx_nina_processing_queue_message_id on public.nina_processing_queue using btree (message_id) TABLESPACE pg_default;

create index IF not exists idx_nina_processing_queue_conversation_id on public.nina_processing_queue using btree (conversation_id) TABLESPACE pg_default;

create index IF not exists idx_nina_processing_queue_scheduled_for on public.nina_processing_queue using btree (scheduled_for) TABLESPACE pg_default;

create index IF not exists idx_nina_processing_queue_priority on public.nina_processing_queue using btree (priority desc) TABLESPACE pg_default;

create trigger trigger_auto_start_nina_orchestrator
after INSERT on nina_processing_queue for EACH row
execute FUNCTION auto_start_nina_orchestrator ();

create trigger update_nina_processing_queue_updated_at BEFORE
update on nina_processing_queue for EACH row
execute FUNCTION update_updated_at_column ();

create table public.nina_settings (
  id uuid not null default gen_random_uuid (),
  is_active boolean not null default true,
  system_prompt_override text null,
  test_system_prompt text null,
  ai_model_mode text null default 'flash'::text,
  elevenlabs_api_key text null,
  elevenlabs_voice_id text not null default '9BWtsMINqrJLrRacOk9x'::text,
  elevenlabs_model text null default 'eleven_turbo_v2_5'::text,
  elevenlabs_stability numeric not null default 0.75,
  elevenlabs_similarity_boost numeric not null default 0.80,
  elevenlabs_style numeric not null default 0.30,
  elevenlabs_speaker_boost boolean not null default true,
  elevenlabs_speed numeric null default 1.0,
  audio_response_enabled boolean null default false,
  whatsapp_provider text null default 'official'::text,
  whatsapp_access_token text null,
  whatsapp_phone_number_id text null,
  whatsapp_business_account_id text null,
  whatsapp_verify_token text null default 'viver-de-ia-nina-webhook'::text,
  evolution_api_url text null,
  evolution_api_key text null,
  evolution_instance_name text null,
  auto_response_enabled boolean not null default true,
  adaptive_response_enabled boolean not null default true,
  message_breaking_enabled boolean not null default true,
  response_delay_min integer not null default 1000,
  response_delay_max integer not null default 3000,
  timezone text not null default 'America/Sao_Paulo'::text,
  business_hours_start time without time zone not null default '09:00:00'::time without time zone,
  business_hours_end time without time zone not null default '18:00:00'::time without time zone,
  business_days integer[] not null default '{1,2,3,4,5}'::integer[],
  async_booking_enabled boolean null default false,
  route_all_to_receiver_enabled boolean not null default false,
  test_phone_numbers jsonb null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint nina_settings_pkey primary key (id),
  constraint nina_settings_whatsapp_provider_check check (
    (
      whatsapp_provider = any (array['official'::text, 'evolution'::text])
    )
  )
) TABLESPACE pg_default;

create index IF not exists idx_nina_settings_is_active on public.nina_settings using btree (is_active) TABLESPACE pg_default;

create index IF not exists idx_nina_settings_evolution_instance on public.nina_settings using btree (evolution_instance_name) TABLESPACE pg_default
where
  (evolution_instance_name is not null);

create trigger update_nina_settings_updated_at BEFORE
update on nina_settings for EACH row
execute FUNCTION update_updated_at_column ();

create table public.profiles (
  id uuid not null default gen_random_uuid (),
  user_id uuid not null,
  full_name text null,
  avatar_url text null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint profiles_pkey primary key (id),
  constraint profiles_user_id_key unique (user_id),
  constraint profiles_user_id_fkey foreign KEY (user_id) references auth.users (id) on delete CASCADE
) TABLESPACE pg_default;

create table public.send_queue (
  id uuid not null default gen_random_uuid (),
  conversation_id uuid not null,
  contact_id uuid not null,
  message_type text not null default 'text'::text,
  from_type text not null default 'nina'::text,
  content text null,
  media_url text null,
  metadata jsonb null default '{}'::jsonb,
  status public.queue_status not null default 'pending'::queue_status,
  priority integer not null default 1,
  retry_count integer not null default 0,
  error_message text null,
  scheduled_at timestamp with time zone null default now(),
  sent_at timestamp with time zone null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint send_queue_pkey primary key (id)
) TABLESPACE pg_default;

create index IF not exists idx_send_queue_status on public.send_queue using btree (status) TABLESPACE pg_default;

create index IF not exists idx_send_queue_contact_id on public.send_queue using btree (contact_id) TABLESPACE pg_default;

create index IF not exists idx_send_queue_conversation_id on public.send_queue using btree (conversation_id) TABLESPACE pg_default;

create index IF not exists idx_send_queue_scheduled_at on public.send_queue using btree (scheduled_at) TABLESPACE pg_default;

create index IF not exists idx_send_queue_priority on public.send_queue using btree (priority desc) TABLESPACE pg_default;

create trigger trigger_auto_start_whatsapp_sender
after INSERT on send_queue for EACH row
execute FUNCTION auto_start_whatsapp_sender ();

create trigger update_send_queue_updated_at BEFORE
update on send_queue for EACH row
execute FUNCTION update_updated_at_column ();

create table public.tag_definitions (
  id uuid not null default gen_random_uuid (),
  key text not null,
  label text not null,
  color text not null default '#3b82f6'::text,
  category text not null default 'custom'::text,
  is_active boolean not null default true,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint tag_definitions_pkey primary key (id),
  constraint tag_definitions_key_key unique (key)
) TABLESPACE pg_default;

create index IF not exists idx_tag_definitions_key on public.tag_definitions using btree (key) TABLESPACE pg_default;

create index IF not exists idx_tag_definitions_category on public.tag_definitions using btree (category) TABLESPACE pg_default;

create trigger update_tag_definitions_updated_at BEFORE
update on tag_definitions for EACH row
execute FUNCTION update_updated_at_column ();

create table public.user_roles (
  id uuid not null default gen_random_uuid (),
  user_id uuid not null,
  role public.app_role not null default 'user'::app_role,
  created_at timestamp with time zone not null default now(),
  constraint user_roles_pkey primary key (id),
  constraint user_roles_user_id_role_key unique (user_id, role),
  constraint user_roles_user_id_fkey foreign KEY (user_id) references auth.users (id) on delete CASCADE
) TABLESPACE pg_default;