# Databricks Integration Guide

This guide explains how to integrate Envira with Databricks SQL and the Databricks Genie agentic framework.

## 📊 Overview

Envira is designed with Databricks integration in mind. The mock data structure mirrors what you'd get from SQL queries, making migration straightforward.

## 🔌 Integration Layers

### 1. Database (Databricks SQL)
Replace mock data with real queries

### 2. AI Agent (Databricks Genie)
Power the chatbot with intelligent responses

### 3. Analytics (Databricks ML)
Add predictive insights and anomaly detection

---

## 1️⃣ Databricks SQL Integration

### Prerequisites

```bash
npm install @databricks/sql
```

### Environment Variables

```env
# .env
DATABRICKS_SERVER_HOSTNAME=your-workspace.cloud.databricks.com
DATABRICKS_HTTP_PATH=/sql/1.0/warehouses/your-warehouse-id
DATABRICKS_ACCESS_TOKEN=your-access-token

# Optional: for different environments
DATABRICKS_CATALOG=your_catalog
DATABRICKS_SCHEMA=sustainability
```

### Connection Setup

Create a database utility file:

```typescript
// server/db/databricks.js
import { DBSQLClient } from '@databricks/sql';

const client = new DBSQLClient();

export async function connectDatabricks() {
  const connection = await client.connect({
    host: process.env.DATABRICKS_SERVER_HOSTNAME,
    path: process.env.DATABRICKS_HTTP_PATH,
    token: process.env.DATABRICKS_ACCESS_TOKEN,
  });
  
  return connection;
}

export async function executeQuery(query, params = []) {
  const connection = await connectDatabricks();
  
  try {
    const session = await connection.openSession();
    const queryOperation = await session.executeStatement(query, {
      runAsync: true,
      maxRows: 10000,
    });
    
    const result = await queryOperation.fetchAll();
    await queryOperation.close();
    await session.close();
    
    return result;
  } catch (error) {
    console.error('Databricks query error:', error);
    throw error;
  } finally {
    await connection.close();
  }
}
```

### Migrate Mock Data to SQL

#### Dashboard Overview (Before)
```javascript
// server/data/mockData.js
export function getDashboardOverview() {
  return {
    kpis: [...]
  };
}
```

#### Dashboard Overview (After)
```javascript
// server/data/databricksData.js
import { executeQuery } from '../db/databricks.js';

export async function getDashboardOverview() {
  const query = `
    SELECT 
      metric_id as id,
      metric_label as label,
      metric_value as value,
      metric_unit as unit,
      percent_change as change,
      change_period as changeLabel,
      trend_direction as trend,
      target_value as target
    FROM ${process.env.DATABRICKS_CATALOG}.sustainability.dashboard_kpis
    WHERE date = CURRENT_DATE
    ORDER BY display_order
  `;
  
  const results = await executeQuery(query);
  
  return {
    kpis: results,
    lastUpdated: new Date().toISOString()
  };
}
```

### Suggested Databricks Table Schema

```sql
-- Dashboard KPIs
CREATE TABLE IF NOT EXISTS sustainability.dashboard_kpis (
  metric_id STRING,
  metric_label STRING,
  metric_value DOUBLE,
  metric_unit STRING,
  percent_change DOUBLE,
  change_period STRING,
  trend_direction STRING,
  target_value DOUBLE,
  date DATE,
  display_order INT
) USING DELTA;

-- Energy Trends
CREATE TABLE IF NOT EXISTS sustainability.energy_trends (
  date DATE,
  energy_consumption DOUBLE,
  renewable_energy_pct DOUBLE,
  carbon_emissions DOUBLE,
  facility_id STRING
) USING DELTA
PARTITIONED BY (date);

-- Facilities
CREATE TABLE IF NOT EXISTS sustainability.facilities (
  facility_id STRING,
  facility_name STRING,
  location STRING,
  country STRING,
  esg_score INT,
  energy_efficiency INT,
  co2_emissions DOUBLE,
  water_usage DOUBLE,
  waste_recycling_pct DOUBLE,
  renewable_energy_pct DOUBLE,
  status STRING,
  active_alerts INT,
  last_updated TIMESTAMP
) USING DELTA;

-- Carbon Emissions (Scope 1, 2, 3)
CREATE TABLE IF NOT EXISTS sustainability.carbon_emissions (
  date DATE,
  facility_id STRING,
  scope INT,
  emissions_tonnes DOUBLE,
  category STRING,
  description STRING
) USING DELTA
PARTITIONED BY (date);

-- ESG Scores
CREATE TABLE IF NOT EXISTS sustainability.esg_scores (
  date DATE,
  category STRING, -- Environmental, Social, Governance
  subcategory STRING,
  score INT,
  target INT,
  facility_id STRING
) USING DELTA
PARTITIONED BY (date);
```

### Sample Data Ingestion

```sql
-- Insert sample data
INSERT INTO sustainability.dashboard_kpis VALUES
  ('total_emissions', 'Total CO₂ Emissions', 45678, 'tonnes', -12.5, 'vs last month', 'down', 42000, CURRENT_DATE, 1),
  ('energy_consumption', 'Energy Consumption', 892456, 'kWh', -8.3, 'vs last month', 'down', 850000, CURRENT_DATE, 2),
  ('renewable_energy', 'Renewable Energy', 68.4, '%', 5.2, 'vs last month', 'up', 75, CURRENT_DATE, 3);
```

---

## 2️⃣ Databricks Genie Integration (Chatbot)

### Prerequisites

The Databricks Genie agentic framework provides natural language query capabilities.

### Setup

```bash
npm install axios
```

### Environment Variables

```env
DATABRICKS_GENIE_SPACE_ID=your-genie-space-id
DATABRICKS_GENIE_API_URL=https://your-workspace.cloud.databricks.com/api/2.0/genie
```

### Backend API Endpoint

Create a new endpoint for Genie:

```javascript
// server/index.js
import axios from 'axios';

app.post('/api/chatbot/query', async (req, res) => {
  try {
    const { message, conversationId } = req.body;
    
    const response = await axios.post(
      `${process.env.DATABRICKS_GENIE_API_URL}/spaces/${process.env.DATABRICKS_GENIE_SPACE_ID}/start-conversation`,
      {
        content: message,
        conversation_id: conversationId || undefined,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.DATABRICKS_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    res.json({
      response: response.data.content,
      conversationId: response.data.conversation_id,
    });
  } catch (error) {
    console.error('Genie API error:', error);
    res.status(500).json({ error: 'Failed to get response from Genie' });
  }
});
```

### Frontend Integration

Update the chatbot component:

```typescript
// src/components/Chatbot.tsx
const handleSend = async () => {
  if (!input.trim()) return;

  const userMessage: Message = {
    id: Date.now().toString(),
    role: 'user',
    content: input,
    timestamp: new Date(),
  };

  setMessages(prev => [...prev, userMessage]);
  setInput('');
  setIsTyping(true);

  try {
    // Call backend API which connects to Databricks Genie
    const response = await fetch('/api/chatbot/query', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: input,
        conversationId: conversationIdRef.current,
      }),
    });

    const data = await response.json();
    
    // Update conversation ID for context
    conversationIdRef.current = data.conversationId;
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: data.response,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, assistantMessage]);
  } catch (error) {
    console.error('Chatbot error:', error);
    const errorMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: 'Sorry, I encountered an error. Please try again.',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, errorMessage]);
  } finally {
    setIsTyping(false);
  }
};
```

### Configure Genie Space

In your Databricks workspace:

1. **Create a Genie Space**
   - Go to Genie in Databricks
   - Create a new space named "Envira Sustainability"

2. **Connect Data Sources**
   - Link your sustainability tables
   - Add table descriptions and column metadata

3. **Define Instructions**
   ```
   You are an AI assistant for Envira, a sustainability control tower.
   
   Your role is to help users:
   - Understand sustainability metrics and KPIs
   - Analyze facility performance
   - Track progress towards ESG goals
   - Provide actionable recommendations
   
   Available data includes:
   - Carbon emissions (Scope 1, 2, 3)
   - Energy consumption and renewable percentages
   - Facility ESG scores and rankings
   - Water usage and waste recycling rates
   
   Always provide specific numbers and cite data sources.
   Be concise but informative.
   Suggest next steps or follow-up actions.
   ```

4. **Test Queries**
   - "What are our total carbon emissions this month?"
   - "Which facility has the best ESG score?"
   - "How much progress have we made towards renewable energy targets?"

---

## 3️⃣ Advanced Features

### Real-time Data Streaming

Use Databricks Delta Live Tables for real-time updates:

```sql
CREATE LIVE TABLE energy_consumption_realtime
AS SELECT 
  timestamp,
  facility_id,
  energy_kwh,
  renewable_pct
FROM STREAM(raw_iot_data)
WHERE event_type = 'energy_reading';
```

### Predictive Analytics

Create ML models for predictions:

```python
# Databricks Notebook
from databricks import automl

summary = automl.forecast(
  dataset=spark.table("sustainability.energy_trends"),
  target_col="energy_consumption",
  time_col="date",
  timeout_minutes=30
)
```

### Anomaly Detection

```sql
CREATE OR REPLACE VIEW sustainability.energy_anomalies AS
SELECT 
  facility_id,
  date,
  energy_consumption,
  AVG(energy_consumption) OVER (
    PARTITION BY facility_id 
    ORDER BY date 
    ROWS BETWEEN 7 PRECEDING AND 1 PRECEDING
  ) as avg_7day,
  CASE 
    WHEN energy_consumption > avg_7day * 1.5 THEN 'HIGH_ANOMALY'
    WHEN energy_consumption < avg_7day * 0.5 THEN 'LOW_ANOMALY'
    ELSE 'NORMAL'
  END as anomaly_status
FROM sustainability.energy_trends;
```

---

## 🔒 Security Best Practices

### 1. Token Management
```javascript
// Use environment variables, never hardcode tokens
// Rotate tokens regularly
// Use service principals for production
```

### 2. Row-Level Security
```sql
-- Grant access based on user roles
CREATE ROW ACCESS POLICY facility_access
ON sustainability.facilities
USING (
  facility_id IN (
    SELECT facility_id 
    FROM user_access_control 
    WHERE user_email = current_user()
  )
);
```

### 3. Query Optimization
```sql
-- Use partitioning for large tables
-- Create appropriate indexes
-- Cache frequently accessed data
CACHE SELECT * FROM sustainability.dashboard_kpis;
```

---

## 🧪 Testing the Integration

### Test Backend Connection

```bash
# Test Databricks SQL connection
curl http://localhost:3000/api/dashboard/overview
```

### Test Genie API

```bash
# Test chatbot endpoint
curl -X POST http://localhost:3000/api/chatbot/query \
  -H "Content-Type: application/json" \
  -d '{"message": "What are our current emissions?"}'
```

### Monitor Performance

```javascript
// Add performance logging
const startTime = Date.now();
const data = await getDashboardOverview();
const duration = Date.now() - startTime;
console.log(`Query took ${duration}ms`);
```

---

## 📊 Data Refresh Strategy

### Option 1: Real-time (WebSocket)
```javascript
// Use Databricks SQL Streaming for real-time updates
// Implement WebSocket in Express for live data push
```

### Option 2: Polling
```javascript
// Client polls every N seconds
// Good for less critical metrics
setInterval(fetchData, 30000); // 30 seconds
```

### Option 3: Hybrid
```javascript
// Critical metrics: real-time
// Historical data: on-demand
// Aggregates: cached for 5 minutes
```

---

## 🚀 Deployment

### Environment Setup

```bash
# Production
export DATABRICKS_SERVER_HOSTNAME=prod.databricks.com
export DATABRICKS_ACCESS_TOKEN=dapi***
export NODE_ENV=production

# Staging
export DATABRICKS_SERVER_HOSTNAME=staging.databricks.com
export DATABRICKS_ACCESS_TOKEN=dapi***
export NODE_ENV=staging
```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Set Databricks credentials
ENV DATABRICKS_SERVER_HOSTNAME=${DATABRICKS_SERVER_HOSTNAME}
ENV DATABRICKS_ACCESS_TOKEN=${DATABRICKS_ACCESS_TOKEN}

EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📚 Resources

- [Databricks SQL Documentation](https://docs.databricks.com/sql/index.html)
- [Databricks Genie Guide](https://docs.databricks.com/genie/index.html)
- [Delta Lake Best Practices](https://docs.databricks.com/delta/best-practices.html)
- [Databricks ML](https://docs.databricks.com/machine-learning/index.html)

---

## 🆘 Troubleshooting

### Connection Issues
```
Error: Connection timeout
→ Check network access to Databricks workspace
→ Verify access token is valid
→ Ensure warehouse is running
```

### Query Performance
```
Slow queries (>5 seconds)
→ Add table partitioning
→ Use Z-ordering for common filters
→ Enable query caching
```

### Genie Responses
```
Generic or incorrect responses
→ Improve space instructions
→ Add more table metadata
→ Provide example queries
```

---

**Ready to go production? Let's make sustainability data-driven! 🌱**









