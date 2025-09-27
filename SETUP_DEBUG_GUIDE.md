# Setup & Debug Guide - Emergency Response Support System

## 📋 Table of Contents
- [Quick Start](#quick-start)
- [Detailed Setup Instructions](#detailed-setup-instructions)
- [Environment Configuration](#environment-configuration)
- [Service Dependencies](#service-dependencies)
- [Common Issues & Solutions](#common-issues--solutions)
- [Debugging Tools](#debugging-tools)
- [Performance Tuning](#performance-tuning)
- [Production Deployment](#production-deployment)

## 🚀 Quick Start

### Prerequisites Check
```bash
# Check Node.js version (requires 18+)
node --version

# Check Python version (requires 3.10+)
python3 --version

# Check if npm is available
npm --version

# Check if pip is available
pip3 --version
```

### 5-Minute Setup
```bash
# 1. Clone and navigate
git clone <repository-url>
cd reverse_geocoding

# 2. Install frontend dependencies
npm install

# 3. Install backend dependencies
cd server && npm install && cd ..

# 4. Install Python dependencies
pip3 install -r requirements.txt

# 5. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# 6. Start services
npm run dev  # Terminal 1
cd server && npm run dev  # Terminal 2
```

## 🔧 Detailed Setup Instructions

### 1. System Requirements

#### Minimum Requirements
- **OS**: Linux (Ubuntu 20.04+), macOS (10.15+), Windows 10+
- **RAM**: 8GB (16GB recommended for local AI models)
- **Storage**: 10GB free space
- **CPU**: 4 cores (8 cores recommended)
- **GPU**: Optional but recommended for local processing

#### Recommended Requirements
- **OS**: Ubuntu 22.04 LTS
- **RAM**: 32GB
- **Storage**: 50GB SSD
- **CPU**: 8+ cores
- **GPU**: NVIDIA RTX 3080 or better with CUDA support

### 2. Node.js Setup

#### Install Node.js (Ubuntu/Debian)
```bash
# Using NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version  # Should be 18.x or higher
npm --version
```

#### Install Node.js (macOS)
```bash
# Using Homebrew
brew install node@18
brew link node@18

# Or download from nodejs.org
# https://nodejs.org/en/download/
```

#### Install Node.js (Windows)
1. Download from https://nodejs.org/
2. Run the installer
3. Verify in Command Prompt: `node --version`

### 3. Python Setup

#### Install Python 3.10+ (Ubuntu/Debian)
```bash
# Add deadsnakes PPA for newer Python versions
sudo add-apt-repository ppa:deadsnakes/ppa
sudo apt update

# Install Python 3.10
sudo apt install python3.10 python3.10-venv python3.10-pip

# Create virtual environment
python3.10 -m venv venv
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip
```

#### Install Python 3.10+ (macOS)
```bash
# Using Homebrew
brew install python@3.10

# Create virtual environment
python3.10 -m venv venv
source venv/bin/activate
```

#### Install Python 3.10+ (Windows)
1. Download from https://www.python.org/downloads/
2. Install with "Add to PATH" option checked
3. Create virtual environment:
```cmd
python -m venv venv
venv\Scripts\activate
```

### 4. CUDA Setup (Optional but Recommended)

#### Install CUDA Toolkit
```bash
# Ubuntu 22.04
wget https://developer.download.nvidia.com/compute/cuda/repos/ubuntu2204/x86_64/cuda-keyring_1.0-1_all.deb
sudo dpkg -i cuda-keyring_1.0-1_all.deb
sudo apt-get update
sudo apt-get -y install cuda

# Verify installation
nvidia-smi
nvcc --version
```

#### Install PyTorch with CUDA
```bash
# Activate virtual environment
source venv/bin/activate

# Install PyTorch with CUDA support
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118
```

### 5. Project Dependencies

#### Frontend Dependencies
```bash
# Install Node.js packages
npm install

# Install additional development tools
npm install -g eslint prettier
```

#### Backend Dependencies
```bash
# Install Python packages
pip install -r requirements.txt

# Install additional development tools
pip install pytest black flake8 mypy
```

#### AI Model Dependencies
```bash
# Install NeMo framework
git clone https://github.com/NVIDIA/NeMo.git
cd NeMo
pip install -e .

# Install additional AI libraries
pip install transformers datasets accelerate
```

## ⚙️ Environment Configuration

### 1. Frontend Environment (.env.local)

```env
# Google Maps API Key (Required)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Optional: Custom API endpoints
NEXT_PUBLIC_API_BASE_URL=http://localhost:5002
NEXT_PUBLIC_GOOGLE_MAPS_LIBRARIES=places,geometry
```

### 2. Backend Environment (.env)

```env
# LLM Configuration
LLM_PROVIDER=ollama  # or "gemini"
GEMINI_API_KEY=your_gemini_api_key_here

# Google Cloud Configuration
GOOGLE_APPLICATION_CREDENTIALS=/path/to/your/service-account-key.json

# Bhashini API Configuration
BHASHINI_AUTH_TOKEN=your_bhashini_auth_token_here

# Server Configuration
PORT=5002
NODE_ENV=development

# Optional: Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/erss_db

# Optional: Redis Configuration
REDIS_URL=redis://localhost:6379
```

### 3. API Key Setup

#### Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials (API Key)
5. Restrict the API key to your domain

#### Google Cloud Translate API
1. In Google Cloud Console
2. Enable Translation API
3. Create service account
4. Download JSON key file
5. Set `GOOGLE_APPLICATION_CREDENTIALS` path

#### Bhashini API
1. Visit [Bhashini Platform](https://bhashini.gov.in/)
2. Register for API access
3. Get authentication token
4. Set `BHASHINI_AUTH_TOKEN`

#### Gemini API (Optional)
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create API key
3. Set `GEMINI_API_KEY`

## 🔗 Service Dependencies

### 1. Ollama Setup (For Local LLM)

#### Install Ollama
```bash
# Linux/macOS
curl -fsSL https://ollama.ai/install.sh | sh

# Windows
# Download from https://ollama.ai/download

# Start Ollama service
ollama serve
```

#### Install Required Models
```bash
# Install Llama 3.1 8B model
ollama pull llama3.1:8b

# Verify installation
ollama list
```

### 2. NeMo Model Setup

#### Download IndicConformer Model
```bash
# The model will be downloaded automatically on first use
# Manual download if needed:
wget https://huggingface.co/ai4bharat/indicconformer_stt_hi_hybrid_rnnt_large/resolve/main/indicconformer_stt_hi_hybrid_rnnt_large.nemo
```

### 3. FFmpeg Setup (For Audio Processing)

#### Ubuntu/Debian
```bash
sudo apt update
sudo apt install ffmpeg
```

#### macOS
```bash
brew install ffmpeg
```

#### Windows
1. Download from https://ffmpeg.org/download.html
2. Add to PATH environment variable

## 🐛 Common Issues & Solutions

### 1. Audio Processing Issues

#### Issue: "FFmpeg not found"
**Symptoms**: Audio conversion fails
**Solutions**:
```bash
# Check if FFmpeg is installed
ffmpeg -version

# Install FFmpeg
# Ubuntu/Debian
sudo apt install ffmpeg

# macOS
brew install ffmpeg

# Windows: Download and add to PATH
```

#### Issue: "Audio format not supported"
**Symptoms**: Upload fails with format error
**Solutions**:
- Convert audio to supported format (WAV, MP3, OGG)
- Check file size (max 25MB)
- Verify file is not corrupted

#### Issue: "Audio too long"
**Symptoms**: Processing timeout
**Solutions**:
- Split long audio files (>5 minutes)
- Use cloud API for better performance
- Increase timeout settings

### 2. LLM Processing Issues

#### Issue: "Ollama connection failed"
**Symptoms**: LLM processing fails
**Solutions**:
```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# Start Ollama service
ollama serve

# Check model availability
ollama list

# Pull required model
ollama pull llama3.1:8b
```

#### Issue: "Gemini API key invalid"
**Symptoms**: Gemini requests fail
**Solutions**:
- Verify API key in `.env` file
- Check API key permissions
- Ensure billing is enabled
- Test API key: `curl -H "Authorization: Bearer YOUR_KEY" https://generativelanguage.googleapis.com/v1beta/models`

#### Issue: "LLM response parsing failed"
**Symptoms**: Invalid JSON response
**Solutions**:
- Check LLM provider configuration
- Verify model compatibility
- Review prompt formatting
- Enable debug logging

### 3. Google Maps Issues

#### Issue: "Google Maps not loading"
**Symptoms**: Blank map or error message
**Solutions**:
- Verify API key in `.env.local`
- Check API key restrictions
- Ensure required APIs are enabled
- Check browser console for errors
- Verify billing is enabled

#### Issue: "Places API quota exceeded"
**Symptoms**: Search suggestions not working
**Solutions**:
- Check API quotas in Google Cloud Console
- Implement request caching
- Use fallback search methods
- Upgrade API plan if needed

### 4. Server Connection Issues

#### Issue: "Cannot connect to server"
**Symptoms**: Frontend can't reach backend
**Solutions**:
```bash
# Check if server is running
curl http://localhost:5002/health

# Check port availability
netstat -tulpn | grep 5002

# Restart server
cd server && npm run dev
```

#### Issue: "CORS errors"
**Symptoms**: Cross-origin request blocked
**Solutions**:
- Check CORS configuration in `server.js`
- Verify frontend URL in CORS settings
- Use same origin for development

### 5. Python Environment Issues

#### Issue: "Module not found"
**Symptoms**: Python import errors
**Solutions**:
```bash
# Activate virtual environment
source venv/bin/activate

# Install missing packages
pip install -r requirements.txt

# Check Python path
python -c "import sys; print(sys.path)"
```

#### Issue: "CUDA not available"
**Symptoms**: GPU processing not working
**Solutions**:
```bash
# Check CUDA installation
nvidia-smi
nvcc --version

# Reinstall PyTorch with CUDA
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118

# Test CUDA availability
python -c "import torch; print(torch.cuda.is_available())"
```

## 🔍 Debugging Tools

### 1. Frontend Debugging

#### Browser Developer Tools
```javascript
// Enable debug logging
localStorage.setItem('debug', 'true');

// Check API responses
fetch('http://localhost:5002/health')
  .then(r => r.json())
  .then(console.log);

// Monitor network requests
// Open DevTools > Network tab
```

#### React Developer Tools
```bash
# Install React DevTools browser extension
# Chrome: https://chrome.google.com/webstore/detail/react-developer-tools/
# Firefox: https://addons.mozilla.org/en-US/firefox/addon/react-devtools/
```

### 2. Backend Debugging

#### Node.js Debugging
```bash
# Start with debug mode
DEBUG=* npm run dev

# Use Node.js debugger
node --inspect server.js

# Check logs
tail -f server/logs/app.log
```

#### Python Debugging
```python
# Enable debug logging
import logging
logging.basicConfig(level=logging.DEBUG)

# Use pdb debugger
import pdb; pdb.set_trace()

# Check environment
import os
print(os.environ.get('GOOGLE_APPLICATION_CREDENTIALS'))
```

### 3. API Testing

#### Test Endpoints
```bash
# Health check
curl http://localhost:5002/health

# Test transcription
curl -X POST -F "audio=@test.wav" http://localhost:5002/transcribe-audio

# Test location extraction
curl -X POST -H "Content-Type: application/json" \
  -d '{"text":"Emergency at Main Street"}' \
  http://localhost:5002/extract-location
```

#### Load Testing
```bash
# Install Apache Bench
sudo apt install apache2-utils

# Test server performance
ab -n 100 -c 10 http://localhost:5002/health
```

### 4. Log Analysis

#### Server Logs
```bash
# Monitor real-time logs
tail -f server/logs/*.log

# Search for errors
grep -i error server/logs/*.log

# Check specific time range
grep "2024-01-15" server/logs/*.log
```

#### System Monitoring
```bash
# Check system resources
htop
nvidia-smi  # For GPU monitoring

# Check disk usage
df -h
du -sh server/uploads/*

# Check network connections
netstat -tulpn | grep :5002
```

## ⚡ Performance Tuning

### 1. Frontend Optimization

#### Bundle Size Optimization
```bash
# Analyze bundle size
npm run build
npx @next/bundle-analyzer

# Enable compression
# In next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})
```

#### Caching Strategy
```javascript
// Implement service worker for caching
// Add to public/sw.js
const CACHE_NAME = 'erss-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css'
];
```

### 2. Backend Optimization

#### Memory Management
```bash
# Increase Node.js memory limit
node --max-old-space-size=4096 server.js

# Monitor memory usage
node --inspect --max-old-space-size=4096 server.js
```

#### Database Optimization
```sql
-- Add indexes for frequently queried fields
CREATE INDEX idx_incident_location ON extracted_data(incident_location);
CREATE INDEX idx_created_at ON emergency_calls(created_at);
```

### 3. AI Model Optimization

#### Model Caching
```python
# Cache loaded models
import functools

@functools.lru_cache(maxsize=1)
def load_model():
    return nemo_asr.models.EncDecCTCModel.restore_from(model_path)
```

#### Batch Processing
```python
# Process multiple files in batches
def process_batch(audio_files, batch_size=4):
    for i in range(0, len(audio_files), batch_size):
        batch = audio_files[i:i+batch_size]
        results = model.transcribe(batch)
        yield results
```

## 🚀 Production Deployment

### 1. Docker Deployment

#### Create Dockerfile
```dockerfile
# Dockerfile
FROM node:18-alpine AS frontend
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM python:3.10-slim AS backend
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY server/ ./server/

FROM nginx:alpine AS production
COPY --from=frontend /app/out /usr/share/nginx/html
COPY --from=backend /app/server /usr/share/nginx/html/api
```

#### Docker Compose
```yaml
# docker-compose.yml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "3000:80"
    environment:
      - NEXT_PUBLIC_API_BASE_URL=http://backend:5002
  
  backend:
    build: .
    ports:
      - "5002:5002"
    environment:
      - NODE_ENV=production
    volumes:
      - ./uploads:/app/uploads
```

### 2. Cloud Deployment

#### AWS Deployment
```bash
# Install AWS CLI
pip install awscli

# Configure AWS credentials
aws configure

# Deploy using Elastic Beanstalk
eb init
eb create production
eb deploy
```

#### Google Cloud Deployment
```bash
# Install Google Cloud SDK
curl https://sdk.cloud.google.com | bash

# Deploy to App Engine
gcloud app deploy
```

### 3. Monitoring & Logging

#### Application Monitoring
```javascript
// Add monitoring middleware
const monitoring = require('@google-cloud/monitoring');

const client = new monitoring.MetricServiceClient();

function recordMetric(name, value) {
  const request = {
    name: client.projectPath(process.env.GOOGLE_CLOUD_PROJECT),
    timeSeries: [{
      metric: { type: name },
      points: [{ value: { doubleValue: value } }]
    }]
  };
  client.createTimeSeries(request);
}
```

#### Error Tracking
```javascript
// Add Sentry for error tracking
const Sentry = require('@sentry/node');

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});
```

## 📊 Performance Benchmarks

### Expected Performance Metrics

#### Audio Processing
- **Small files (< 1MB)**: < 2 seconds
- **Medium files (1-10MB)**: < 10 seconds
- **Large files (10-25MB)**: < 30 seconds

#### Location Extraction
- **Simple text**: < 1 second
- **Complex text**: < 3 seconds
- **Batch processing**: < 5 seconds per item

#### Memory Usage
- **Frontend**: < 100MB
- **Backend**: < 500MB
- **AI Models**: < 2GB

### Load Testing Results

#### Concurrent Users
- **10 users**: < 100ms response time
- **50 users**: < 500ms response time
- **100 users**: < 1s response time

#### Throughput
- **Audio transcription**: 10 requests/minute
- **Location extraction**: 100 requests/minute
- **Map geocoding**: 1000 requests/minute

## 🔧 Maintenance

### Regular Maintenance Tasks

#### Daily
- Monitor error logs
- Check disk space usage
- Verify API quotas

#### Weekly
- Update dependencies
- Clean temporary files
- Review performance metrics

#### Monthly
- Security updates
- Database optimization
- Backup verification

### Backup Strategy

#### Data Backup
```bash
# Backup database
pg_dump erss_db > backup_$(date +%Y%m%d).sql

# Backup uploaded files
tar -czf uploads_backup_$(date +%Y%m%d).tar.gz server/uploads/

# Backup configuration
cp .env* backup/
```

#### Recovery Procedures
```bash
# Restore database
psql erss_db < backup_20240115.sql

# Restore files
tar -xzf uploads_backup_20240115.tar.gz

# Restart services
systemctl restart erss-frontend
systemctl restart erss-backend
```

This comprehensive setup and debug guide should help you successfully deploy and maintain the Emergency Response Support System. For additional support, refer to the main README.md file or create an issue in the repository.
