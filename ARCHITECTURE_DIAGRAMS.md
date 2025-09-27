# System Architecture Diagrams

This document contains detailed Mermaid diagrams illustrating the Emergency Response Support System architecture, data flow, and component relationships.

## System Overview

```mermaid
graph TB
    subgraph "User Interface Layer"
        UI[Web Browser]
        MAP[Google Maps]
        AUDIO[Audio Controls]
        TEXT[Text Input]
    end
    
    subgraph "Frontend Application"
        NEXT[Next.js App]
        REACT[React Components]
        HOOKS[Custom Hooks]
    end
    
    subgraph "Backend Services"
        NODE[Node.js Server]
        EXPRESS[Express.js API]
        MULTER[File Upload Handler]
    end
    
    subgraph "AI Processing Pipeline"
        ASR[Speech-to-Text]
        LLM[Language Model]
        EXTRACT[Location Extraction]
        VALIDATE[Data Validation]
    end
    
    subgraph "External Services"
        BHASHINI[Bhashini API]
        GOOGLE[Google Services]
        NEMO[NeMo Framework]
    end
    
    UI --> NEXT
    NEXT --> REACT
    REACT --> NODE
    NODE --> ASR
    ASR --> BHASHINI
    ASR --> NEMO
    NODE --> LLM
    LLM --> GOOGLE
    EXTRACT --> VALIDATE
    VALIDATE --> MAP
```

## Data Processing Flow

```mermaid
flowchart TD
    START([User Input]) --> INPUT_TYPE{Input Type?}
    
    INPUT_TYPE -->|Audio File| AUDIO_UPLOAD[Upload Audio]
    INPUT_TYPE -->|Live Recording| RECORD[Start Recording]
    INPUT_TYPE -->|Text Input| TEXT_INPUT[Enter Text]
    
    AUDIO_UPLOAD --> CONVERT[Convert to WAV]
    RECORD --> STOP[Stop Recording]
    STOP --> CONVERT
    TEXT_INPUT --> TRANSCRIBE[Transcribe Audio]
    CONVERT --> TRANSCRIBE
    
    TRANSCRIBE --> ASR_SERVICE{ASR Service}
    ASR_SERVICE -->|Cloud| BHASHINI_API[Bhashini API]
    ASR_SERVICE -->|Local| NEMO_MODEL[NeMo Model]
    
    BHASHINI_API --> TRANSLATE[Translate to English]
    NEMO_MODEL --> TRANSLATE
    TRANSLATE --> EXTRACT_LOCATION[Extract Location]
    
    EXTRACT_LOCATION --> LLM_SERVICE{LLM Service}
    LLM_SERVICE -->|Ollama| OLLAMA[Local Ollama]
    LLM_SERVICE -->|Gemini| GEMINI[Google Gemini]
    
    OLLAMA --> STRUCTURED_DATA[Structured Data]
    GEMINI --> STRUCTURED_DATA
    STRUCTURED_DATA --> VALIDATE_DATA[Validate Data]
    
    VALIDATE_DATA --> GEOCODE[Geocode Location]
    GEOCODE --> DISPLAY_MAP[Display on Map]
    DISPLAY_MAP --> END([Complete])
```

## Component Architecture

```mermaid
graph LR
    subgraph "Frontend Components"
        SIDEBAR[Sidebar]
        AUDIO_CTRL[AudioControls]
        TRANSCRIPT[TranscriptPanel]
        DATA_PANEL[ExtractedDataPanel]
        SEARCH[SearchBox]
    end
    
    subgraph "Backend Modules"
        SERVER[server.js]
        BHASHINI_API[bhashini_api.py]
        BHASHINI_MODEL[bhashini_model.py]
        LLM_PROC[llm_processor.py]
        TEXT_PROC[text_processor.py]
        SCHEMA[schema.py]
    end
    
    subgraph "External Integrations"
        GOOGLE_MAPS[Google Maps API]
        GOOGLE_TRANSLATE[Google Translate]
        BHASHINI_CLOUD[Bhashini Cloud]
        OLLAMA_LOCAL[Ollama Local]
    end
    
    SIDEBAR --> AUDIO_CTRL
    SIDEBAR --> TRANSCRIPT
    SIDEBAR --> DATA_PANEL
    TRANSCRIPT --> SEARCH
    
    AUDIO_CTRL --> SERVER
    TRANSCRIPT --> SERVER
    SEARCH --> GOOGLE_MAPS
    
    SERVER --> BHASHINI_API
    SERVER --> BHASHINI_MODEL
    SERVER --> LLM_PROC
    SERVER --> TEXT_PROC
    
    BHASHINI_API --> BHASHINI_CLOUD
    BHASHINI_MODEL --> NEMO_FRAMEWORK[NeMo Framework]
    LLM_PROC --> OLLAMA_LOCAL
    LLM_PROC --> GOOGLE_TRANSLATE
    
    TEXT_PROC --> SCHEMA
    SCHEMA --> VALIDATION[Data Validation]
```

## API Request Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant F as Frontend
    participant N as Node.js Server
    participant B as Bhashini API
    participant L as LLM Processor
    participant G as Google Maps
    
    Note over C,G: Audio Processing Flow
    
    C->>F: Upload Audio File
    F->>N: POST /transcribe-audio
    N->>B: Send Audio Data
    B-->>N: Return Transcript
    N-->>F: Send Transcript
    
    Note over C,G: Location Extraction Flow
    
    F->>N: POST /extract-location
    N->>L: Process Text
    L-->>N: Return Structured Data
    N-->>F: Send Location Data
    
    Note over C,G: Map Visualization Flow
    
    F->>G: Geocode Location
    G-->>F: Return Coordinates
    F->>C: Display Map with Marker
```

## Error Handling Flow

```mermaid
flowchart TD
    REQUEST[API Request] --> VALIDATE{Validate Input}
    VALIDATE -->|Invalid| ERROR_400[Return 400 Error]
    VALIDATE -->|Valid| PROCESS[Process Request]
    
    PROCESS --> ASR_CALL[Call ASR Service]
    ASR_CALL --> ASR_SUCCESS{ASR Success?}
    ASR_SUCCESS -->|No| ASR_ERROR[ASR Error Handler]
    ASR_SUCCESS -->|Yes| LLM_CALL[Call LLM Service]
    
    ASR_ERROR --> RETRY_ASR{Retry ASR?}
    RETRY_ASR -->|Yes| ASR_CALL
    RETRY_ASR -->|No| ERROR_500[Return 500 Error]
    
    LLM_CALL --> LLM_SUCCESS{LLM Success?}
    LLM_SUCCESS -->|No| LLM_ERROR[LLM Error Handler]
    LLM_SUCCESS -->|Yes| GEOCODE_CALL[Call Geocoding]
    
    LLM_ERROR --> RETRY_LLM{Retry LLM?}
    RETRY_LLM -->|Yes| LLM_CALL
    RETRY_LLM -->|No| ERROR_500
    
    GEOCODE_CALL --> GEOCODE_SUCCESS{Geocoding Success?}
    GEOCODE_SUCCESS -->|No| GEOCODE_ERROR[Geocoding Error Handler]
    GEOCODE_SUCCESS -->|Yes| SUCCESS[Return Success Response]
    
    GEOCODE_ERROR --> FALLBACK[Use Fallback Location]
    FALLBACK --> SUCCESS
```

## Database Schema (Conceptual)

```mermaid
erDiagram
    EMERGENCY_CALL {
        string id PK
        string transcript
        string audio_file_path
        datetime created_at
        string status
    }
    
    EXTRACTED_DATA {
        string id PK
        string call_id FK
        string event_type
        string event_sub_type
        string incident_location
        string area
        string specified_matter
        string identification
        string victim_gender
        string state_of_victim
        float processing_time
        datetime extracted_at
    }
    
    LOCATION_DATA {
        string id PK
        string extracted_data_id FK
        float latitude
        float longitude
        string formatted_address
        string place_id
        datetime geocoded_at
    }
    
    PROCESSING_LOG {
        string id PK
        string call_id FK
        string step_name
        string status
        string error_message
        float duration
        datetime timestamp
    }
    
    EMERGENCY_CALL ||--o{ EXTRACTED_DATA : "has"
    EXTRACTED_DATA ||--o{ LOCATION_DATA : "located_at"
    EMERGENCY_CALL ||--o{ PROCESSING_LOG : "logged_in"
```

## Deployment Architecture

```mermaid
graph TB
    subgraph "Production Environment"
        LB[Load Balancer]
        WEB1[Web Server 1]
        WEB2[Web Server 2]
        API1[API Server 1]
        API2[API Server 2]
        DB[(Database)]
        CACHE[(Redis Cache)]
    end
    
    subgraph "External Services"
        GOOGLE_CLOUD[Google Cloud Services]
        BHASHINI_CLOUD[Bhashini Cloud]
        CDN[Content Delivery Network]
    end
    
    subgraph "Monitoring & Logging"
        MONITOR[Monitoring Service]
        LOGS[Log Aggregation]
        ALERTS[Alert System]
    end
    
    LB --> WEB1
    LB --> WEB2
    WEB1 --> API1
    WEB2 --> API2
    API1 --> DB
    API2 --> DB
    API1 --> CACHE
    API2 --> CACHE
    
    API1 --> GOOGLE_CLOUD
    API2 --> GOOGLE_CLOUD
    API1 --> BHASHINI_CLOUD
    API2 --> BHASHINI_CLOUD
    
    WEB1 --> CDN
    WEB2 --> CDN
    
    API1 --> MONITOR
    API2 --> MONITOR
    MONITOR --> LOGS
    MONITOR --> ALERTS
```

## Security Architecture

```mermaid
graph TB
    subgraph "Client Side"
        BROWSER[Web Browser]
        HTTPS[HTTPS Connection]
    end
    
    subgraph "Edge Security"
        WAF[Web Application Firewall]
        RATE_LIMIT[Rate Limiting]
        CORS[CORS Policy]
    end
    
    subgraph "Application Security"
        AUTH[Authentication]
        VALIDATE[Input Validation]
        SANITIZE[Data Sanitization]
        ENCRYPT[Data Encryption]
    end
    
    subgraph "API Security"
        API_KEY[API Key Management]
        TOKEN[Token Validation]
        AUDIT[Audit Logging]
    end
    
    subgraph "Data Security"
        ENCRYPT_STORAGE[Encrypted Storage]
        BACKUP[Secure Backup]
        RETENTION[Data Retention Policy]
    end
    
    BROWSER --> HTTPS
    HTTPS --> WAF
    WAF --> RATE_LIMIT
    RATE_LIMIT --> CORS
    CORS --> AUTH
    AUTH --> VALIDATE
    VALIDATE --> SANITIZE
    SANITIZE --> ENCRYPT
    ENCRYPT --> API_KEY
    API_KEY --> TOKEN
    TOKEN --> AUDIT
    AUDIT --> ENCRYPT_STORAGE
    ENCRYPT_STORAGE --> BACKUP
    BACKUP --> RETENTION
```

## Performance Optimization Strategy

```mermaid
graph TD
    subgraph "Frontend Optimization"
        LAZY[Lazy Loading]
        CACHE_FRONT[Browser Caching]
        COMPRESS[Asset Compression]
        CDN_USE[CDN Usage]
    end
    
    subgraph "Backend Optimization"
        CONN_POOL[Connection Pooling]
        CACHE_BACK[Server-side Caching]
        ASYNC[Async Processing]
        QUEUE[Message Queue]
    end
    
    subgraph "AI Model Optimization"
        MODEL_CACHE[Model Caching]
        BATCH[Batch Processing]
        GPU[GPU Acceleration]
        QUANTIZE[Model Quantization]
    end
    
    subgraph "Database Optimization"
        INDEX[Database Indexing]
        QUERY_OPT[Query Optimization]
        PARTITION[Data Partitioning]
        REPLICA[Read Replicas]
    end
    
    LAZY --> CONN_POOL
    CACHE_FRONT --> CACHE_BACK
    COMPRESS --> ASYNC
    CDN_USE --> QUEUE
    
    CONN_POOL --> MODEL_CACHE
    CACHE_BACK --> BATCH
    ASYNC --> GPU
    QUEUE --> QUANTIZE
    
    MODEL_CACHE --> INDEX
    BATCH --> QUERY_OPT
    GPU --> PARTITION
    QUANTIZE --> REPLICA
```

These diagrams provide a comprehensive view of the Emergency Response Support System architecture, showing how different components interact, how data flows through the system, and how various aspects like security, performance, and deployment are handled.
