# Data Model: AI Chatbot + MCP Tools

**Feature**: AI Chatbot + MCP Tools
**Date**: 2026-01-23
**Related Spec**: [spec.md](./spec.md)
**Related Plan**: [plan.md](./plan.md)

## Entity Definitions

### Conversation
Represents a series of related messages between user and chatbot

**Attributes**:
- id: UUID (primary key)
- user_id: String (foreign key to user)
- title: String (optional, auto-generated from first message)
- created_at: DateTime
- updated_at: DateTime
- is_active: Boolean

**Relationships**:
- One-to-many with Message (conversation has many messages)

### Message
Individual communication within a conversation

**Attributes**:
- id: UUID (primary key)
- conversation_id: UUID (foreign key to conversation)
- sender_type: Enum (USER, SYSTEM, AGENT)
- content: Text
- role: String (user, assistant, system)
- timestamp: DateTime
- message_type: Enum (TEXT, TOOL_CALL, TOOL_RESPONSE)

**Relationships**:
- Many-to-one with Conversation (message belongs to one conversation)

### Task
User's todo item managed through the chat interface

**Attributes**:
- id: UUID (primary key)
- user_id: String (foreign key to user)
- title: String
- description: Text (optional)
- status: Enum (PENDING, COMPLETED, ARCHIVED)
- created_at: DateTime
- updated_at: DateTime
- completed_at: DateTime (optional)

**Relationships**:
- Belongs to one user (via user_id)

## Database Schema

### conversations table
```
id: UUID (PK)
user_id: VARCHAR
title: VARCHAR
created_at: TIMESTAMP
updated_at: TIMESTAMP
is_active: BOOLEAN
```

### messages table
```
id: UUID (PK)
conversation_id: UUID (FK to conversations)
sender_type: VARCHAR (USER/SYSTEM/AGENT)
content: TEXT
role: VARCHAR (user/assistant/system)
timestamp: TIMESTAMP
message_type: VARCHAR (TEXT/TOOL_CALL/TOOL_RESPONSE)
```

### tasks table
```
id: UUID (PK)
user_id: VARCHAR (FK to user)
title: VARCHAR
description: TEXT
status: VARCHAR (PENDING/COMPLETED/ARCHIVED)
created_at: TIMESTAMP
updated_at: TIMESTAMP
completed_at: TIMESTAMP
```

## Indexes
- conversations.user_id
- conversations.created_at
- messages.conversation_id
- messages.timestamp
- tasks.user_id
- tasks.status
- tasks.created_at

## Constraints
- Foreign key constraints to maintain referential integrity
- User isolation: All queries must filter by user_id
- Cascade deletion: When conversation is deleted, all related messages are deleted