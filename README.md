# Emergency Response Support System (ERSS) - Reverse Geocoding & Location Extraction

## 📋 Table of Contents
- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Installation & Setup](#installation--setup)
- [Usage Guide](#usage-guide)
- [API Documentation](#api-documentation)
- [Development Guide](#development-guide)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## 🎯 Project Overview

The Emergency Response Support System (ERSS) is an advanced AI-powered application designed to extract location information from emergency call transcripts and audio recordings. The system combines multiple technologies including speech-to-text, natural language processing, and geocoding to provide accurate location data for emergency response teams.

### Key Capabilities
- **Audio Transcription**: Convert emergency call recordings to text using Bhashini AI models
- **Location Extraction**: Use LLM-powered text analysis to extract precise location information
- **Interactive Mapping**: Visualize extracted locations on Google Maps with real-time search
- **Multi-language Support**: Handle Hindi and English emergency calls
- **Real-time Processing**: Live audio recording and immediate transcription

## 🏗️ System Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[Next.js Web App] --> B[React Components]
        B --> C[Google Maps Integration]
        B --> D[Audio Controls]
        B --> E[Transcript Panel]
        B --> F[Data Visualization]
    end
    
    subgraph "Backend Services"
        G[Node.js Server] --> H[Express.js API]
        H --> I[Audio Processing]
        H --> J[Text Processing]
        H --> K[Location Extraction]
    end
    
    subgraph "AI/ML Services"
        L[Bhashini ASR Model] --> M[Hindi Speech-to-Text]
        N[Google Translate API] --> O[Language Translation]
        P[LLM Processor] --> Q[Location Extraction]
        R[NeMo Framework] --> S[Advanced ASR]
    end
    
    subgraph "External APIs"
        T[Google Maps API] --> U[Geocoding]
        V[Bhashini API] --> W[Cloud ASR]
        X[Google Cloud Translate] --> Y[Translation Service]
    end
    
    A --> G
    G --> L
    G --> N
    G --> P
    G --> T
    L --> V
    N --> X
    P --> R
```

### Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant NodeServer
    participant BhashiniAPI
    participant LLMProcessor
    participant GoogleMaps
    
    User->>Frontend: Upload Audio/Enter Text
    Frontend->>NodeServer: POST /transcribe-audio
    NodeServer->>BhashiniAPI: Process Audio
    BhashiniAPI-->>NodeServer: Return Transcript
    NodeServer-->>Frontend: Send Transcript
    
    Frontend->>NodeServer: POST /extract-location
    NodeServer->>LLMProcessor: Process Text
    LLMProcessor-->>NodeServer: Return Structured Data
    NodeServer-->>Frontend: Send Location Data
    
    Frontend->>GoogleMaps: Geocode Location
    GoogleMaps-->>Frontend: Return Coordinates
    Frontend->>User: Display Map with Marker
```

## ✨ Features

### 🎤 Audio Processing
- **Live Recording**: Real-time audio capture with browser MediaRecorder API
- **File Upload**: Support for multiple audio formats (WAV, MP3, OGG, WebM, M4A, AAC)
- **Audio Conversion**: Automatic format conversion to 16kHz WAV for optimal processing
- **Quality Optimization**: Noise suppression and echo cancellation

### 🗣️ Speech-to-Text
- **Bhashini Integration**: AI4Bharat's advanced Hindi ASR models
- **NeMo Framework**: Local processing with NVIDIA NeMo toolkit
- **Dual Processing**: Both cloud API and local model support
- **Language Detection**: Automatic Hindi/English language identification

### 🧠 AI-Powered Analysis
- **LLM Integration**: Support for both Ollama and Google Gemini models
- **Structured Extraction**: Extract 20+ fields from emergency transcripts
- **Event Classification**: Categorize incidents into predefined types
- **Location Intelligence**: Smart location parsing and formatting

### 🗺️ Interactive Mapping
- **Google Maps Integration**: Real-time map visualization
- **Location Search**: Autocomplete search with place predictions
- **Geocoding**: Convert addresses to precise coordinates
- **Marker Management**: Dynamic marker placement and updates

### 📊 Data Visualization
- **Structured Display**: Clean presentation of extracted data
- **Priority Fields**: Highlight most important information
- **Real-time Updates**: Live status updates during processing
- **Export Capabilities**: JSON data export for further analysis

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15.3.5 with React 19
- **Styling**: Tailwind CSS 4.0
- **Maps**: Google Maps JavaScript API
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **Audio Processing**: Web Audio API, MediaRecorder

### Backend
- **Runtime**: Node.js with Express.js
- **File Handling**: Multer for multipart uploads
- **CORS**: Cross-origin resource sharing enabled
- **Process Management**: Child process spawning for Python integration

### AI/ML Stack
- **Speech Recognition**: 
  - Bhashini API (Cloud)
  - NeMo Framework (Local)
  - AI4Bharat IndicConformer model
- **Language Processing**:
  - Google Translate API
  - Ollama (Local LLM)
  - Google Gemini 2.0 Flash
- **Text Processing**:
  - Pydantic for data validation
  - Loguru for logging
  - Fuzzy string matching

### Python Dependencies
- **Core ML**: PyTorch, NumPy, SciPy
- **Audio Processing**: SoundFile, PyDub, LibROSA
- **NLP**: Transformers, SentencePiece
- **Cloud Services**: Google Cloud Translate, Bhashini API
- **Data Validation**: Pydantic, Marshmallow

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+
- CUDA-compatible GPU (recommended for local processing)
- Google Cloud API keys
- Bhashini API access

### 1. Clone the Repository
```bash
git clone <repository-url>
cd reverse_geocoding
```

### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Google Maps API key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 3. Backend Setup
```bash
cd server

# Install Node.js dependencies
npm install

# Install Python dependencies
pip install -r ../requirements.txt
```

### 4. AI Model Setup
```bash
# Download NeMo models (if using local processing)
# The model will be automatically downloaded on first use
# Ensure you have sufficient disk space (~2GB for models)

# Set up Google Cloud credentials
export GOOGLE_APPLICATION_CREDENTIALS="path/to/your/service-account-key.json"
```

### 5. Environment Configuration
Create a `.env` file in the server directory:
```env
# LLM Configuration
LLM_PROVIDER=ollama  # or "gemini"
GEMINI_API_KEY=your_gemini_api_key

# Google Cloud
GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account-key.json

# Bhashini API
BHASHINI_AUTH_TOKEN=your_bhashini_token
```

### 6. Start Services

#### Option A: Development Mode
```bash
# Terminal 1: Start Node.js server
cd server
npm run dev

# Terminal 2: Start Next.js frontend
npm run dev
```

#### Option B: Production Mode
```bash
# Build and start
npm run build
npm start
```

## 📖 Usage Guide

### Basic Workflow

1. **Access the Application**
   - Open http://localhost:3000 in your browser
   - The interface shows a map with a sidebar for controls

2. **Input Audio/Text**
   - **Record Audio**: Click the red "Record" button and speak
   - **Upload File**: Click "Upload Audio" to select an audio file
   - **Enter Text**: Type or paste transcript text directly

3. **Process and Extract**
   - The system automatically transcribes audio
   - Location extraction happens automatically
   - Results appear in the sidebar panel

4. **View Results**
   - Extracted location appears on the map
   - Detailed analysis shows in the data panel
   - Search box allows manual location search

### Advanced Features

#### Custom LLM Configuration
```python
# In server/.env
LLM_PROVIDER=gemini  # Switch to Google Gemini
GEMINI_API_KEY=your_api_key

# Or use Ollama with custom model
LLM_PROVIDER=ollama
# Ensure Ollama is running with llama3.1:8b model
```

#### Batch Processing
```python
# Process multiple files programmatically
from server.text_processor import TextProcessor

processor = TextProcessor()
results = processor.process_batch([
    "Emergency call transcript 1...",
    "Emergency call transcript 2..."
])
```

## 🔌 API Documentation

### Endpoints

#### POST /transcribe-audio
Transcribe audio file to text.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: audio file (WAV, MP3, OGG, WebM, M4A, AAC)

**Response:**
```json
{
  "success": true,
  "transcript": "Transcribed text content",
  "message": "Audio transcribed successfully"
}
```

#### POST /extract-location
Extract location and structured data from text.

**Request:**
- Method: POST
- Content-Type: application/json
- Body: `{"text": "Emergency call transcript..."}`

**Response:**
```json
{
  "success": true,
  "location": "Extracted location string",
  "rawData": {
    "event_type": "TRAFFIC INCIDENTS",
    "event_sub_type": "ACCIDENT",
    "incident_location": "Main Street, Dehradun",
    "area": "Dehradun",
    "specified_matter": "Car accident with injuries",
    "identification": "John Doe",
    "state_of_victim": "Injured",
    "processing_time": 1.23
  },
  "extractedFields": {
    "incident_location": "Main Street, Dehradun",
    "area": "Dehradun"
  }
}
```

#### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running",
  "llmEnabled": true,
  "transcriptionEnabled": true
}
```

### Data Schema

#### ProcessedOutput Schema
```python
class ProcessedOutput(BaseModel):
    # Core fields
    event_type: str  # VIOLENT CRIME, THEFT & BURGLARY, etc.
    event_sub_type: str  # ASSAULT, VEHICLE THEFT, etc.
    incident_location: Optional[str]
    area: Optional[str]
    specified_matter: Optional[str]
    
    # Person details
    identification: Optional[str]
    victim_gender: str  # male, female, not specified
    victim_age: Optional[str]
    state_of_victim: str  # Distressed, Stable, Injured, etc.
    
    # Incident details
    object_involved: Optional[str]
    used_weapons: Optional[str]
    mode_of_threat: Optional[str]
    injury_type: Optional[str]
    
    # Metadata
    processing_time: float
    timestamp: datetime
    file_name: str
```

## 🛠️ Development Guide

### Project Structure
```
reverse_geocoding/
├── app/                          # Next.js frontend
│   ├── components/               # React components
│   │   ├── AudioControls.js     # Audio recording/upload
│   │   ├── ExtractedDataPanel.js # Data visualization
│   │   ├── SearchBox.js         # Location search
│   │   ├── Sidebar.js           # Main sidebar
│   │   └── TranscriptPanel.js   # Text input/display
│   ├── hooks/                   # Custom React hooks
│   │   └── useDebounce.js       # Debounce utility
│   ├── globals.css              # Global styles
│   ├── layout.js                # App layout
│   └── page.js                  # Main page
├── server/                      # Backend services
│   ├── bhashini_api.py          # Bhashini API integration
│   ├── bhashini_model.py        # Local NeMo model
│   ├── llm_processor.py         # LLM text processing
│   ├── schema.py                # Data validation schemas
│   ├── server.js                # Express.js server
│   ├── text_processor.py        # Main text processing
│   ├── transcribe_audio.py      # Audio transcription
│   └── uploads/                 # Temporary file storage
├── NeMo/                        # NeMo framework (cloned)
├── ai4bharat_hi_stt.ipynb       # Jupyter notebook for testing
├── requirements.txt              # Python dependencies
├── package.json                 # Node.js dependencies
└── README.md                    # This file
```

### Adding New Features

#### 1. New Data Fields
```python
# In server/schema.py
class ProcessedOutput(BaseModel):
    # Add new field
    new_field: Optional[str] = None
    
    # Update validation if needed
    @field_validator('new_field')
    @classmethod
    def validate_new_field(cls, v):
        # Add validation logic
        return v
```

#### 2. New LLM Providers
```python
# In server/text_processor.py
def _call_llm(self, prompt: str) -> Dict[str, Any]:
    if self.llm_provider == "new_provider":
        # Implement new provider logic
        pass
    # ... existing providers
```

#### 3. New Audio Formats
```python
# In server/transcribe_audio.py
def convert_to_wav(input_path, output_path):
    # Add new format support
    if file_extension == '.new_format':
        # Conversion logic
        pass
```

### Testing

#### Unit Tests
```bash
# Test Python components
cd server
python -m pytest tests/

# Test Node.js API
npm test
```

#### Integration Tests
```bash
# Test full pipeline
python test.py
```

#### Manual Testing
1. Start both servers
2. Open browser to localhost:3000
3. Test audio recording and upload
4. Verify location extraction
5. Check map visualization

## 🔧 Troubleshooting

### Common Issues

#### 1. Audio Transcription Fails
**Symptoms**: Audio uploads but no transcript generated
**Solutions**:
- Check Bhashini API credentials
- Verify audio file format (should be WAV, 16kHz)
- Check server logs for error messages
- Ensure sufficient disk space for temporary files

#### 2. Location Extraction Returns "Uttarakhand" Only
**Symptoms**: All extractions return just the state name
**Solutions**:
- Check LLM service (Ollama/Gemini) is running
- Verify API keys are correct
- Check text input quality
- Review LLM provider configuration

#### 3. Google Maps Not Loading
**Symptoms**: Map appears blank or shows error
**Solutions**:
- Verify Google Maps API key is set
- Check API key permissions (Maps JavaScript API, Places API)
- Ensure billing is enabled on Google Cloud
- Check browser console for errors

#### 4. Slow Processing
**Symptoms**: Long delays in transcription/extraction
**Solutions**:
- Use GPU acceleration for local models
- Switch to cloud APIs for faster processing
- Optimize audio file size
- Check network connectivity

#### 5. Memory Issues
**Symptoms**: Server crashes or becomes unresponsive
**Solutions**:
- Increase Node.js memory limit: `node --max-old-space-size=4096 server.js`
- Use cloud APIs instead of local models
- Process files in smaller batches
- Monitor system resources

### Debug Mode

Enable detailed logging:
```bash
# Python components
export LOG_LEVEL=DEBUG
python server/text_processor.py

# Node.js server
DEBUG=* npm run dev
```

### Performance Optimization

#### For Production
1. **Use Cloud APIs**: Switch to Bhashini cloud API for transcription
2. **Enable Caching**: Cache frequently used locations
3. **Optimize Models**: Use smaller, faster models
4. **Load Balancing**: Distribute load across multiple instances

#### For Development
1. **Local Models**: Use Ollama for faster iteration
2. **Mock Services**: Create mock APIs for testing
3. **Reduced Processing**: Process smaller audio files
4. **Debug Logging**: Enable detailed logging for troubleshooting

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make changes and test thoroughly
4. Commit with descriptive messages
5. Push to your fork
6. Create a pull request

### Code Standards
- **Python**: Follow PEP 8, use type hints
- **JavaScript**: Use ESLint configuration
- **Documentation**: Update README for new features
- **Testing**: Add tests for new functionality

### Reporting Issues
When reporting issues, include:
- Operating system and version
- Node.js and Python versions
- Error messages and logs
- Steps to reproduce
- Expected vs actual behavior

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **AI4Bharat**: For the Bhashini ASR models and API
- **NVIDIA NeMo**: For the advanced speech recognition framework
- **Google**: For Maps API and Translation services
- **Ollama**: For local LLM capabilities
- **Next.js Team**: For the excellent React framework

## 📞 Support

For technical support or questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation
- Contact the development team

---

**Note**: This system is designed for emergency response scenarios. Ensure proper testing and validation before deploying in production environments.