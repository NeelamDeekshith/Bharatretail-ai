import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  Bot,
  TrendingUp,
  Users,
  Package,
  UploadCloud,
  Code2,
  Search,
  Filter,
  Database,
  Send,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  FileSpreadsheet,
  Terminal,
  Copy,
  Check,
  RefreshCw,
  Layers,
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
  Plus,
  Clock,
  BarChart3,
  PieChart as PieChartIcon,
  SlidersHorizontal,
  FolderTree,
  FileCode,
  Play,
  IndianRupee,
  Smartphone,
  MapPin
} from 'lucide-react';

// ============================================================================
// 1. REALISTIC SEEDED INDIAN RETAIL DATASET (FY 2026-27) & RAG CONTEXT
// ============================================================================

const INITIAL_TRANSACTIONS = [
  // Apr 2026 (FY 26-27 Q1)
  { id: 'ORD-2601', date: '2026-04-06', customer_id: 'CUST-IN01', customer_name: 'Aarav Sharma', city: 'Mumbai', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'West', category: 'Electronics & Audio', sku: 'EL-BOAT-550', product: 'boAt Rockerz 550 ANC Headphones', qty: 18, unit_price: 2499, unit_cost: 1380, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 14, reorder_point: 30 },
  { id: 'ORD-2602', date: '2026-04-12', customer_id: 'CUST-IN02', customer_name: 'Priya Nair', city: 'Bengaluru', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'South', category: 'Grocery & Staples', sku: 'GR-AASH-10', product: 'Aashirvaad Shudh Chakki Atta 10kg', qty: 45, unit_price: 485, unit_cost: 375, gst_rate: 5, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 165, reorder_point: 60 },
  { id: 'ORD-2603', date: '2026-04-19', customer_id: 'CUST-IN03', customer_name: 'Rohan Verma', city: 'Delhi NCR', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'North', category: 'Home & Kitchen', sku: 'HK-PRES-05', product: 'Prestige Svachh Pressure Cooker 5L', qty: 14, unit_price: 2890, unit_cost: 1790, gst_rate: 12, payment_mode: 'Credit/Debit Card', stock_on_hand: 11, reorder_point: 22 },
  { id: 'ORD-2604', date: '2026-04-25', customer_id: 'CUST-IN04', customer_name: 'Ananya Reddy', city: 'Hyderabad', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'South', category: 'Ethnic & Apparel', sku: 'EA-FAB-101', product: 'FabIndia Handloom Silk Kurta', qty: 12, unit_price: 3490, unit_cost: 1680, gst_rate: 12, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 48, reorder_point: 25 },

  // May 2026
  { id: 'ORD-2605', date: '2026-05-04', customer_id: 'CUST-IN05', customer_name: 'Vikramaditya Iyer', city: 'Chennai', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'South', category: 'Electronics & Audio', sku: 'EL-NOIS-05', product: 'Noise ColorFit Pro 5 Max Smartwatch', qty: 22, unit_price: 3999, unit_cost: 2150, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 9, reorder_point: 25 },
  { id: 'ORD-2606', date: '2026-05-11', customer_id: 'CUST-IN06', customer_name: 'Sneha Kulkarni', city: 'Pune', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'West', category: 'Home & Kitchen', sku: 'HK-CROM-01', product: 'Crompton Silent Pro Ceiling Fan', qty: 16, unit_price: 4299, unit_cost: 2650, gst_rate: 18, payment_mode: 'NetBanking', stock_on_hand: 34, reorder_point: 20 },
  { id: 'ORD-2607', date: '2026-05-18', customer_id: 'CUST-IN07', customer_name: 'Karthik Menon', city: 'Kochi', city_tier: 'Tier-2', segment: 'At-Risk', region: 'South', category: 'Grocery & Staples', sku: 'GR-TATA-05', product: 'Tata Sampann Unpolished Toor Dal 5kg', qty: 38, unit_price: 840, unit_cost: 635, gst_rate: 5, payment_mode: 'Cash on Delivery (COD)', stock_on_hand: 112, reorder_point: 45 },
  { id: 'ORD-2608', date: '2026-05-26', customer_id: 'CUST-IN08', customer_name: 'Meera Joshi', city: 'Jaipur', city_tier: 'Tier-2', segment: 'Festive Shopper', region: 'North', category: 'Ethnic & Apparel', sku: 'EA-WWOM-22', product: "W Women's Cotton Anarkali Set", qty: 19, unit_price: 2799, unit_cost: 1320, gst_rate: 12, payment_mode: 'Cash on Delivery (COD)', stock_on_hand: 62, reorder_point: 25 },

  // Jun 2026
  { id: 'ORD-2609', date: '2026-06-05', customer_id: 'CUST-IN01', customer_name: 'Aarav Sharma', city: 'Mumbai', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'West', category: 'Electronics & Audio', sku: 'EL-ONEP-03', product: 'OnePlus Nord Buds 3 TWS', qty: 28, unit_price: 2299, unit_cost: 1290, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 16, reorder_point: 35 },
  { id: 'ORD-2610', date: '2026-06-14', customer_id: 'CUST-IN09', customer_name: 'Siddharth Gupta', city: 'Kolkata', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'East', category: 'Home & Kitchen', sku: 'HK-MILT-01', product: 'Milton Thermosteel Flask 1L (Pack of 2)', qty: 35, unit_price: 1499, unit_cost: 810, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 220, reorder_point: 40 },
  { id: 'ORD-2611', date: '2026-06-22', customer_id: 'CUST-IN10', customer_name: 'Divya Patel', city: 'Ahmedabad', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'West', category: 'Grocery & Staples', sku: 'GR-FORT-05', product: 'Fortune Sunlite Refined Oil 5L Jar', qty: 42, unit_price: 725, unit_cost: 560, gst_rate: 5, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 88, reorder_point: 50 },

  // Jul 2026 (Monsoon D2C Dip — Higher COD RTO & Logistics Delays)
  { id: 'ORD-2612', date: '2026-07-08', customer_id: 'CUST-IN07', customer_name: 'Karthik Menon', city: 'Kochi', city_tier: 'Tier-2', segment: 'At-Risk', region: 'South', category: 'Grocery & Staples', sku: 'GR-ORGA-01', product: 'Organic India Tulsi Green Tea 100 Bags', qty: 30, unit_price: 540, unit_cost: 295, gst_rate: 5, payment_mode: 'Cash on Delivery (COD)', stock_on_hand: 195, reorder_point: 35 },
  { id: 'ORD-2613', date: '2026-07-16', customer_id: 'CUST-IN03', customer_name: 'Rohan Verma', city: 'Delhi NCR', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'North', category: 'Electronics & Audio', sku: 'EL-PORT-09', product: 'Portronics Konnect 65W GaN Charger', qty: 24, unit_price: 1299, unit_cost: 640, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 42, reorder_point: 30 },
  { id: 'ORD-2614', date: '2026-07-25', customer_id: 'CUST-IN08', customer_name: 'Meera Joshi', city: 'Jaipur', city_tier: 'Tier-2', segment: 'Festive Shopper', region: 'North', category: 'Home & Kitchen', sku: 'HK-BORO-06', product: 'Borosil Glass Mixing Bowl Set (6 Pc)', qty: 18, unit_price: 1350, unit_cost: 720, gst_rate: 18, payment_mode: 'Cash on Delivery (COD)', stock_on_hand: 76, reorder_point: 25 },

  // Aug 2026 (Independence Day Freedom Sale)
  { id: 'ORD-2615', date: '2026-08-12', customer_id: 'CUST-IN02', customer_name: 'Priya Nair', city: 'Bengaluru', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'South', category: 'Electronics & Audio', sku: 'EL-NOIS-05', product: 'Noise ColorFit Pro 5 Max Smartwatch', qty: 32, unit_price: 3999, unit_cost: 2150, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 9, reorder_point: 25 },
  { id: 'ORD-2616', date: '2026-08-15', customer_id: 'CUST-IN04', customer_name: 'Ananya Reddy', city: 'Hyderabad', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'South', category: 'Ethnic & Apparel', sku: 'EA-ALLE-08', product: 'Allen Solly Formal Linen Shirt', qty: 26, unit_price: 2399, unit_cost: 1150, gst_rate: 12, payment_mode: 'Credit/Debit Card', stock_on_hand: 54, reorder_point: 30 },
  { id: 'ORD-2617', date: '2026-08-24', customer_id: 'CUST-IN06', customer_name: 'Sneha Kulkarni', city: 'Pune', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'West', category: 'Grocery & Staples', sku: 'GR-AASH-10', product: 'Aashirvaad Shudh Chakki Atta 10kg', qty: 60, unit_price: 485, unit_cost: 375, gst_rate: 5, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 165, reorder_point: 60 },

  // Sep 2026 (Pre-Navratri Early Gifting)
  { id: 'ORD-2618', date: '2026-09-07', customer_id: 'CUST-IN10', customer_name: 'Divya Patel', city: 'Ahmedabad', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'West', category: 'Ethnic & Apparel', sku: 'EA-MANY-01', product: 'Manyavar Festive Silk Sherwani Set', qty: 14, unit_price: 8999, unit_cost: 4450, gst_rate: 12, payment_mode: 'Credit/Debit Card', stock_on_hand: 8, reorder_point: 18 },
  { id: 'ORD-2619', date: '2026-09-16', customer_id: 'CUST-IN01', customer_name: 'Aarav Sharma', city: 'Mumbai', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'West', category: 'Home & Kitchen', sku: 'HK-PRES-05', product: 'Prestige Svachh Pressure Cooker 5L', qty: 24, unit_price: 2890, unit_cost: 1790, gst_rate: 12, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 11, reorder_point: 22 },
  { id: 'ORD-2620', date: '2026-09-25', customer_id: 'CUST-IN05', customer_name: 'Vikramaditya Iyer', city: 'Chennai', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'South', category: 'Electronics & Audio', sku: 'EL-BOAT-550', product: 'boAt Rockerz 550 ANC Headphones', qty: 29, unit_price: 2499, unit_cost: 1380, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 14, reorder_point: 30 },

  // Oct 2026 (Diwali Mega Festive Surge — Peak FY26-27 Month)
  { id: 'ORD-2621', date: '2026-10-08', customer_id: 'CUST-IN01', customer_name: 'Aarav Sharma', city: 'Mumbai', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'West', category: 'Ethnic & Apparel', sku: 'EA-MANY-01', product: 'Manyavar Festive Silk Sherwani Set', qty: 22, unit_price: 8999, unit_cost: 4450, gst_rate: 12, payment_mode: 'Credit/Debit Card', stock_on_hand: 8, reorder_point: 18 },
  { id: 'ORD-2622', date: '2026-10-14', customer_id: 'CUST-IN02', customer_name: 'Priya Nair', city: 'Bengaluru', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'South', category: 'Electronics & Audio', sku: 'EL-NOIS-05', product: 'Noise ColorFit Pro 5 Max Smartwatch', qty: 40, unit_price: 3999, unit_cost: 2150, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 9, reorder_point: 25 },
  { id: 'ORD-2623', date: '2026-10-19', customer_id: 'CUST-IN04', customer_name: 'Ananya Reddy', city: 'Hyderabad', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'South', category: 'Ethnic & Apparel', sku: 'EA-FAB-101', product: 'FabIndia Handloom Silk Kurta', qty: 30, unit_price: 3490, unit_cost: 1680, gst_rate: 12, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 48, reorder_point: 25 },
  { id: 'ORD-2624', date: '2026-10-24', customer_id: 'CUST-IN03', customer_name: 'Rohan Verma', city: 'Delhi NCR', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'North', category: 'Home & Kitchen', sku: 'HK-PRES-05', product: 'Prestige Svachh Pressure Cooker 5L', qty: 34, unit_price: 2890, unit_cost: 1790, gst_rate: 12, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 11, reorder_point: 22 },
  { id: 'ORD-2625', date: '2026-10-28', customer_id: 'CUST-IN09', customer_name: 'Siddharth Gupta', city: 'Kolkata', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'East', category: 'Electronics & Audio', sku: 'EL-ONEP-03', product: 'OnePlus Nord Buds 3 TWS', qty: 36, unit_price: 2299, unit_cost: 1290, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 16, reorder_point: 35 },

  // Nov 2026 (Wedding Season & Post-Diwali Replenishment)
  { id: 'ORD-2626', date: '2026-11-05', customer_id: 'CUST-IN10', customer_name: 'Divya Patel', city: 'Ahmedabad', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'West', category: 'Ethnic & Apparel', sku: 'EA-MANY-01', product: 'Manyavar Festive Silk Sherwani Set', qty: 18, unit_price: 8999, unit_cost: 4450, gst_rate: 12, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 8, reorder_point: 18 },
  { id: 'ORD-2627', date: '2026-11-12', customer_id: 'CUST-IN08', customer_name: 'Meera Joshi', city: 'Jaipur', city_tier: 'Tier-2', segment: 'Festive Shopper', region: 'North', category: 'Ethnic & Apparel', sku: 'EA-WWOM-22', product: "W Women's Cotton Anarkali Set", qty: 28, unit_price: 2799, unit_cost: 1320, gst_rate: 12, payment_mode: 'Cash on Delivery (COD)', stock_on_hand: 62, reorder_point: 25 },
  { id: 'ORD-2628', date: '2026-11-18', customer_id: 'CUST-IN02', customer_name: 'Priya Nair', city: 'Bengaluru', city_tier: 'Tier-1', segment: 'VIP Champion', region: 'South', category: 'Grocery & Staples', sku: 'GR-TATA-05', product: 'Tata Sampann Unpolished Toor Dal 5kg', qty: 55, unit_price: 840, unit_cost: 635, gst_rate: 5, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 112, reorder_point: 45 },
  { id: 'ORD-2629', date: '2026-11-24', customer_id: 'CUST-IN06', customer_name: 'Sneha Kulkarni', city: 'Pune', city_tier: 'Tier-1', segment: 'Loyal Repeat', region: 'West', category: 'Electronics & Audio', sku: 'EL-BOAT-550', product: 'boAt Rockerz 550 ANC Headphones', qty: 25, unit_price: 2499, unit_cost: 1380, gst_rate: 18, payment_mode: 'UPI (PhonePe/GPay)', stock_on_hand: 14, reorder_point: 30 }
];

const RAG_KNOWLEDGE_BASE = [
  {
    id: 'DOC-IN-FEST-01',
    title: 'FY 2026-27 Festive & Monsoon Seasonality Playbook',
    source: 'chromadb://bharat_retail_ops/fy26_27_calendar.md',
    content: 'July 2026 experienced a 28% seasonal contraction due to heavy monsoon transit delays across West/South hubs and higher Tier-2 COD return-to-origin (RTO) rates. Conversely, October 2026 (Navratri & Diwali Mega Sale) drove record D2C demand in Ethnic Wear (Manyavar, FabIndia) and Consumer Audio (Noise, boAt).'
  },
  {
    id: 'DOC-IN-UPI-02',
    title: 'UPI Prepaid Conversion & Tier-2 COD RTO Guardrails',
    source: 'chromadb://payments/upi_cod_policy.pdf',
    content: 'Orders paid via UPI (PhonePe/GPay/BHIM) exhibit <2.1% RTO rates compared to 14.8% on Cash on Delivery (COD) in Tier-2/Tier-3 cities. Offering an instant ₹75–₹150 UPI checkout discount improves net contribution margin.'
  },
  {
    id: 'DOC-IN-GST-03',
    title: 'Indian GST Slab & Warehouse Replenishment SOP',
    source: 'chromadb://tax_supply/gst_replenishment.docx',
    content: 'Grocery & Staples attract 5% GST, Ethnic Apparel & Kitchen Cookware 12% GST, and Consumer Electronics 18% GST. SKUs falling below reorder_point across Mumbai (Bhiwandi) and Bengaluru (Hoskote) fulfillment centers require 48-hour vendor PO release.'
  }
];

// ============================================================================
// 2. PRODUCTION FULL-STACK CODE BLUEPRINT REPOSITORY (INDIA LOCALIZED)
// ============================================================================

const CODE_BLUEPRINT_FILES = [
  {
    path: 'README.md',
    lang: 'markdown',
    description: 'BharatRetail AI — System Architecture, INR/GST Schema & Docker Deployment',
    content: `# BharatRetail AI — GenAI Retail Analytics Platform (India Edition)

An enterprise AI-powered retail intelligence platform engineered for Indian D2C & Omnichannel retail enterprises, built with **LangChain SQL Agents**, **ChromaDB RAG**, **FastAPI**, **PostgreSQL**, and **React**.

## 🇮🇳 India-First Retail Capabilities
- **INR (₹) Lakhs & Crores Analytics**: Native Indian currency aggregations across SKUs, zones (North, South, West, East), and Tier-1/Tier-2 cities.
- **GST & Payment Mode Intelligence**: Tracks 5%, 12%, and 18% GST slabs alongside UPI (PhonePe/GPay) vs. Cash on Delivery (COD) conversion efficiency.
- **Hybrid SQL + Festive RAG Agent**: Combines read-only PostgreSQL queries with ChromaDB operational context (Diwali/Navratri demand surges, Monsoon logistics notes, RTO policies).

## 🏗 System Architecture

\`\`\`
┌────────────────────┐      REST API         ┌──────────────────────────────┐
│   React Frontend   │ ◄───────────────────► │       FastAPI Backend        │
│ (INR Lakhs/Crores) │                       │  /api/v1/chat  /upload-csv   │
└────────────────────┘                       └──────────────┬───────────────┘
                                                            │
                     ┌──────────────────────────────────────┴───────────────────┐
                     ▼                                                          ▼
      ┌──────────────────────────────┐                           ┌──────────────────────────────┐
      │     LangChain SQL Agent      │                           │     ChromaDB RAG Pipeline    │
      │  • SELECT-Only Guardrails    │                           │  • HuggingFace MiniLM-L6-v2  │
      │  • OpenAI GPT-4o / Llama-3   │                           │  • Diwali/GST/RTO Playbooks  │
      └──────────────┬───────────────┘                           └──────────────────────────────┘
                     │
                     ▼
      ┌──────────────────────────────┐
      │   PostgreSQL Retail Warehouse│
      │  • transactions (INR & GST)  │
      │  • city_tier, payment_mode   │
      └──────────────────────────────┘
\`\`\`

## 🚀 Quickstart Execution

\`\`\`bash
# 1. Configure environment variables
cp .env.example .env

# 2. Launch PostgreSQL, FastAPI & React containers
docker-compose up --build -d

# 3. Seed Indian FY 2026-27 retail dataset
docker exec -it bharatretail-backend python -m database.seed_india
\`\`\`
`
  },
  {
    path: 'backend/main.py',
    lang: 'python',
    description: 'FastAPI REST APIs with Indian Retail CSV Schema Validation & Chat Endpoint',
    content: `import io
import logging
import pandas as pd
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from database.models import get_db, Transaction, init_db
from ai_engine.agent import BharatRetailAgent
from ai_engine.rag_pipeline import BharatRAGPipeline

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("bharatretail.api")

app = FastAPI(
    title="BharatRetail GenAI Analytics API",
    version="2.0.0",
    description="Enterprise Indian Retail & D2C AI Analytics Backend"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

rag_pipeline = BharatRAGPipeline()
sql_agent = BharatRetailAgent(rag_pipeline=rag_pipeline)


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=3, max_length=500)
    session_id: str = Field(default="fy26-27-session")


class ChatResponse(BaseModel):
    answer: str
    sql_query: str
    rag_context: list[dict]
    data_rows: list[dict]
    recommendations: list[str]


@app.on_event("startup")
def on_startup():
    init_db()
    rag_pipeline.ingest_indian_retail_docs()
    logger.info("BharatRetail PostgreSQL & ChromaDB RAG store ready.")


@app.post("/api/v1/chat", response_model=ChatResponse)
async def ask_analytics_assistant(payload: ChatRequest):
    """Executes hybrid RAG + Read-Only SQL Agent workflow in INR."""
    try:
        result = await sql_agent.run_query(
            question=payload.question,
            session_id=payload.session_id
        )
        return ChatResponse(**result)
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception:
        logger.exception("Agent execution failed")
        raise HTTPException(status_code=500, detail="Analytics engine error.")


@app.post("/api/v1/datasets/upload")
async def upload_indian_retail_dataset(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """Validates, cleans, and ingests Indian retail CSV/Excel files into PostgreSQL."""
    if not file.filename.endswith((".csv", ".xlsx")):
        raise HTTPException(status_code=400, detail="Only .csv or .xlsx files supported.")

    contents = await file.read()
    df = pd.read_csv(io.BytesIO(contents)) if file.filename.endswith(".csv") else pd.read_excel(io.BytesIO(contents))

    required_cols = {"date", "product", "category", "region", "qty", "unit_price"}
    missing = required_cols - set(df.columns.str.lower())
    if missing:
        raise HTTPException(status_code=422, detail=f"Missing required columns: {missing}")

    df.columns = df.columns.str.lower()
    df = df.dropna(subset=["date", "product", "qty", "unit_price"])

    records = [
        Transaction(
            date=str(row["date"]),
            customer_name=row.get("customer_name", "Walk-In Customer"),
            city=row.get("city", "Mumbai"),
            city_tier=row.get("city_tier", "Tier-1"),
            segment=row.get("segment", "Loyal Repeat"),
            region=row["region"],
            category=row["category"],
            sku=row.get("sku", f"IN-SKU-{idx}"),
            product=row["product"],
            qty=int(row["qty"]),
            unit_price=float(row["unit_price"]),
            unit_cost=float(row.get("unit_cost", float(row["unit_price"]) * 0.55)),
            gst_rate=int(row.get("gst_rate", 18)),
            payment_mode=row.get("payment_mode", "UPI (PhonePe/GPay)"),
            stock_on_hand=int(row.get("stock_on_hand", 50)),
            reorder_point=int(row.get("reorder_point", 20)),
        )
        for idx, row in df.iterrows()
    ]
    db.bulk_save_objects(records)
    db.commit()

    return {"status": "success", "ingested_rows": len(records), "currency": "INR"}
`
  },
  {
    path: 'ai_engine/agent.py',
    lang: 'python',
    description: 'LangChain SQL Agent with INR/GST Prompt Engineering & Read-Only Guardrails',
    content: `import os
import re
from sqlalchemy import create_engine, text
from langchain_openai import ChatOpenAI
from langchain_community.utilities import SQLDatabase
from langchain.prompts import ChatPromptTemplate

FORBIDDEN_SQL_KEYWORDS = re.compile(
    r"\\b(DROP|DELETE|UPDATE|INSERT|ALTER|TRUNCATE|GRANT|REVOKE|EXEC)\\b",
    re.IGNORECASE
)


class BharatRetailAgent:
    def __init__(self, rag_pipeline):
        self.db_url = os.getenv("DATABASE_URL")
        self.engine = create_engine(self.db_url)
        self.sql_db = SQLDatabase(self.engine, include_tables=["transactions"])
        self.rag = rag_pipeline
        self.llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.0)

    def _validate_read_only_sql(self, sql: str) -> str:
        cleaned = sql.strip().rstrip(";")
        if not cleaned.lower().startswith("select"):
            raise ValueError("Security Guardrail: Only SELECT queries are permitted.")
        if FORBIDDEN_SQL_KEYWORDS.search(cleaned):
            raise ValueError("Security Guardrail: Mutating SQL statements blocked.")
        return cleaned

    async def run_query(self, question: str, session_id: str) -> dict:
        rag_docs = self.rag.retrieve(question, top_k=2)
        context_str = "\\n".join([f"- {d['title']}: {d['content']}" for d in rag_docs])

        sql_prompt = ChatPromptTemplate.from_template(
            "Schema (all prices in INR ₹):\\n{schema}\\n\\n"
            "Write a single PostgreSQL SELECT query to answer: {question}. "
            "Return ONLY raw SQL without markdown fences."
        )
        raw_sql = (sql_prompt | self.llm).invoke({
            "schema": self.sql_db.get_table_info(),
            "question": question
        }).content

        safe_sql = self._validate_read_only_sql(raw_sql)

        with self.engine.connect() as conn:
            result = conn.execute(text(safe_sql))
            columns = list(result.keys())
            rows = [dict(zip(columns, r)) for r in result.fetchall()]

        synthesis_prompt = ChatPromptTemplate.from_template(
            "Question: {question}\\nSQL Data (INR): {rows}\\nIndian Retail RAG Context: {context}\\n"
            "Provide an executive summary using Indian Rupees (₹, Lakhs/Crores) grounded strictly in SQL numbers."
        )
        summary = (synthesis_prompt | self.llm).invoke({
            "question": question,
            "rows": rows[:15],
            "context": context_str
        }).content

        return {
            "answer": summary,
            "sql_query": safe_sql,
            "rag_context": rag_docs,
            "data_rows": rows[:10],
            "recommendations": [
                "Incentivize UPI prepaid checkout with ₹100 instant cashback on Tier-2 COD orders.",
                "Release vendor POs for low-stock festive SKUs at Bhiwandi & Hoskote hubs."
            ]
        }
`
  },
  {
    path: 'ai_engine/rag_pipeline.py',
    lang: 'python',
    description: 'HuggingFace Sentence-Transformers + ChromaDB Indian Retail Knowledge Store',
    content: `import os
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.schema import Document


class BharatRAGPipeline:
    def __init__(self):
        model_name = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
        persist_dir = os.getenv("CHROMA_PERSIST_DIR", "./chroma_bharat_store")

        self.embeddings = HuggingFaceEmbeddings(model_name=model_name)
        self.vectorstore = Chroma(
            collection_name="bharat_retail_context",
            embedding_function=self.embeddings,
            persist_directory=persist_dir
        )

    def ingest_indian_retail_docs(self):
        docs = [
            Document(
                page_content="October 2026 Navratri & Diwali festive season drove record D2C demand across Ethnic Wear and Consumer Audio, while July monsoon transit delays lowered Q2 velocity.",
                metadata={"title": "FY26-27 Festive & Monsoon Calendar", "source": "fy26_27_calendar.md"}
            ),
            Document(
                page_content="UPI orders (PhonePe/GPay) show <2.1% RTO vs 14.8% on Cash on Delivery (COD) in Tier-2 cities like Jaipur and Kochi.",
                metadata={"title": "UPI vs COD RTO Playbook", "source": "upi_cod_policy.pdf"}
            ),
            Document(
                page_content="GST Slabs: 5% on Grocery & Staples, 12% on Ethnic Apparel & Cookware, 18% on Electronics & Audio.",
                metadata={"title": "GST Compliance & Warehouse SOP", "source": "gst_replenishment.docx"}
            ),
        ]
        self.vectorstore.add_documents(docs)

    def retrieve(self, query: str, top_k: int = 2) -> list[dict]:
        matches = self.vectorstore.similarity_search(query, k=top_k)
        return [
            {
                "title": m.metadata.get("title", "Business Doc"),
                "source": m.metadata.get("source", "chroma://bharat"),
                "content": m.page_content
            }
            for m in matches
        ]
`
  },
  {
    path: 'database/models.py',
    lang: 'python',
    description: 'SQLAlchemy PostgreSQL Schema with INR, City Tier, GST & UPI/COD Fields',
    content: `import os
from sqlalchemy import create_engine, Column, Integer, String, Float
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./bharat_retail.db")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(String, index=True, nullable=False)
    customer_id = Column(String, index=True)
    customer_name = Column(String, nullable=False)
    city = Column(String, index=True, nullable=False)
    city_tier = Column(String, default="Tier-1")
    segment = Column(String, index=True)
    region = Column(String, index=True, nullable=False)
    category = Column(String, index=True, nullable=False)
    sku = Column(String, index=True, nullable=False)
    product = Column(String, nullable=False)
    qty = Column(Integer, nullable=False)
    unit_price = Column(Float, nullable=False)
    unit_cost = Column(Float, nullable=False)
    gst_rate = Column(Integer, default=18)
    payment_mode = Column(String, default="UPI (PhonePe/GPay)")
    stock_on_hand = Column(Integer, default=50)
    reorder_point = Column(Integer, default=20)


def init_db():
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
`
  },
  {
    path: 'docker-compose.yml',
    lang: 'yaml',
    description: 'Multi-Container Deployment (PostgreSQL + FastAPI + React)',
    content: `version: "3.9"

services:
  db:
    image: postgres:16-alpine
    container_name: bharatretail-postgres
    environment:
      POSTGRES_USER: bharat_admin
      POSTGRES_PASSWORD: bharat_secure_password
      POSTGRES_DB: bharat_retail_dw
    ports:
      - "5432:5432"
    volumes:
      - pgdata_india:/var/lib/postgresql/data

  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    container_name: bharatretail-backend
    env_file:
      - .env
    ports:
      - "8000:8000"
    depends_on:
      - db

  frontend:
    build:
      context: ./frontend
    container_name: bharatretail-frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

volumes:
  pgdata_india:
`
  }
];

// ============================================================================
// 3. INDIAN CURRENCY FORMATTERS (LAKHS / CRORES & en-IN)
// ============================================================================

const fmtINRCompact = (val) => {
  const num = Number(val) || 0;
  const abs = Math.abs(num);
  if (abs >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  }
  if (abs >= 100000) {
    return `₹${(num / 100000).toFixed(2)} L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(num);
};

const fmtINRExact = (val) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(val) || 0);

const MONTH_NAMES = {
  '01': 'Jan',
  '02': 'Feb',
  '03': 'Mar',
  '04': 'Apr',
  '05': 'May',
  '06': 'Jun',
  '07': 'Jul',
  '08': 'Aug',
  '09': 'Sep',
  '10': 'Oct',
  '11': 'Nov',
  '12': 'Dec'
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Core Data State
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [datasetLabel, setDatasetLabel] = useState('BharatRetail_FY26_27_India.db (Seeded)');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Filters
  const [selectedRegion, setSelectedRegion] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // AI Chatbot State
  const [chatSessions, setChatSessions] = useState([
    {
      id: 'sess-in-1',
      title: 'FY26-27 Diwali Surge & Stock Audit',
      timestamp: 'Today, 3:05 PM IST',
      messages: [
        {
          id: 'm-welcome',
          role: 'assistant',
          timestamp: '3:05 PM',
          text: 'Namaste! Welcome to **BharatRetail AI**. I am connected to your live Indian retail PostgreSQL warehouse and ChromaDB operational knowledge store. Ask me about top-selling SKUs in ₹, Diwali/Monsoon revenue trends, UPI vs. COD share, GST collections, or low-stock warehouse alerts.',
          sql: null,
          ragDocs: [],
          tableData: null,
          recommendations: []
        }
      ]
    }
  ]);
  const [activeSessionId, setActiveSessionId] = useState('sess-in-1');
  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const chatEndRef = useRef(null);

  // Upload & Ingestion State
  const [uploadStatus, setUploadStatus] = useState(null);
  const fileInputRef = useRef(null);

  // Code Blueprint Explorer State
  const [selectedCodeFile, setSelectedCodeFile] = useState(CODE_BLUEPRINT_FILES[0].path);
  const [copiedFile, setCopiedFile] = useState(null);

  // Filtered Transactions based on Global Region, Category & Search
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchRegion = selectedRegion === 'ALL' || t.region === selectedRegion;
      const matchCategory = selectedCategory === 'ALL' || t.category === selectedCategory;
      const matchSearch =
        !searchQuery.trim() ||
        t.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.city || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchRegion && matchCategory && matchSearch;
    });
  }, [transactions, selectedRegion, selectedCategory, searchQuery]);

  // Unique Regions & Categories
  const regions = useMemo(() => ['ALL', ...Array.from(new Set(transactions.map((t) => t.region)))], [transactions]);
  const categories = useMemo(() => ['ALL', ...Array.from(new Set(transactions.map((t) => t.category)))], [transactions]);

  // Core KPI & Aggregated Analytics (Computed dynamically from live INR records)
  const analytics = useMemo(() => {
    let totalRevenue = 0;
    let totalCost = 0;
    let totalGstCollected = 0;
    let totalUnits = 0;
    let upiRevenue = 0;
    let codRevenue = 0;

    const customerSet = new Set();
    const monthlyMap = {};
    const categoryMap = {};
    const regionMap = {};
    const paymentMap = {};
    const productMap = {};
    const customerMap = {};

    filteredTransactions.forEach((t) => {
      const rev = t.qty * t.unit_price;
      const cost = t.qty * t.unit_cost;
      const profit = rev - cost;
      const gstRate = t.gst_rate ?? 18;
      const gstAmt = (rev * gstRate) / (100 + gstRate);

      totalRevenue += rev;
      totalCost += cost;
      totalGstCollected += gstAmt;
      totalUnits += t.qty;
      customerSet.add(t.customer_id || t.customer_name);

      const pMode = t.payment_mode || 'UPI (PhonePe/GPay)';
      if (pMode.toLowerCase().includes('upi')) upiRevenue += rev;
      if (pMode.toLowerCase().includes('cod') || pMode.toLowerCase().includes('cash')) codRevenue += rev;

      if (!paymentMap[pMode]) {
        paymentMap[pMode] = { mode: pMode, revenue: 0, orders: 0 };
      }
      paymentMap[pMode].revenue += rev;
      paymentMap[pMode].orders += 1;

      // Monthly grouping (YYYY-MM)
      const ym = t.date.slice(0, 7);
      if (!monthlyMap[ym]) {
        const mCode = ym.slice(5, 7);
        monthlyMap[ym] = { ym, label: MONTH_NAMES[mCode] || ym, revenue: 0, profit: 0, orders: 0 };
      }
      monthlyMap[ym].revenue += rev;
      monthlyMap[ym].profit += profit;
      monthlyMap[ym].orders += 1;

      // Category grouping
      if (!categoryMap[t.category]) {
        categoryMap[t.category] = { category: t.category, revenue: 0, profit: 0, units: 0 };
      }
      categoryMap[t.category].revenue += rev;
      categoryMap[t.category].profit += profit;
      categoryMap[t.category].units += t.qty;

      // Region grouping
      if (!regionMap[t.region]) {
        regionMap[t.region] = { region: t.region, revenue: 0, profit: 0, orders: 0 };
      }
      regionMap[t.region].revenue += rev;
      regionMap[t.region].profit += profit;
      regionMap[t.region].orders += 1;

      // Product / SKU grouping
      if (!productMap[t.sku]) {
        productMap[t.sku] = {
          sku: t.sku,
          product: t.product,
          category: t.category,
          gstRate,
          unitsSold: 0,
          revenue: 0,
          profit: 0,
          unitPrice: t.unit_price,
          stockOnHand: t.stock_on_hand,
          reorderPoint: t.reorder_point
        };
      }
      productMap[t.sku].unitsSold += t.qty;
      productMap[t.sku].revenue += rev;
      productMap[t.sku].profit += profit;

      // Customer grouping
      const cKey = t.customer_id || t.customer_name;
      if (!customerMap[cKey]) {
        customerMap[cKey] = {
          id: cKey,
          name: t.customer_name,
          city: t.city || 'Mumbai',
          cityTier: t.city_tier || 'Tier-1',
          segment: t.segment || 'Loyal Repeat',
          region: t.region,
          orders: 0,
          units: 0,
          ltv: 0,
          profitContribution: 0,
          lastOrder: t.date
        };
      }
      customerMap[cKey].orders += 1;
      customerMap[cKey].units += t.qty;
      customerMap[cKey].ltv += rev;
      customerMap[cKey].profitContribution += profit;
      if (t.date > customerMap[cKey].lastOrder) customerMap[cKey].lastOrder = t.date;
    });

    const netProfit = totalRevenue - totalCost;
    const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
    const totalOrders = filteredTransactions.length;
    const aov = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const upiSharePct = totalRevenue > 0 ? (upiRevenue / totalRevenue) * 100 : 0;

    const monthlyTrend = Object.values(monthlyMap).sort((a, b) => a.ym.localeCompare(b.ym));
    const categoryBreakdown = Object.values(categoryMap).sort((a, b) => b.revenue - a.revenue);
    const regionBreakdown = Object.values(regionMap).sort((a, b) => b.revenue - a.revenue);
    const paymentBreakdown = Object.values(paymentMap).sort((a, b) => b.revenue - a.revenue);
    const productPerformance = Object.values(productMap).sort((a, b) => b.revenue - a.revenue);
    const customerLeaderboard = Object.values(customerMap).sort((a, b) => b.ltv - a.ltv);

    const lowStockItems = productPerformance.filter((p) => p.stockOnHand < p.reorderPoint);
    const overstockedItems = productPerformance.filter((p) => p.stockOnHand > p.reorderPoint * 3.5);

    return {
      totalRevenue,
      netProfit,
      totalGstCollected,
      profitMargin,
      totalOrders,
      totalUnits,
      aov,
      upiSharePct,
      codRevenue,
      activeCustomers: customerSet.size,
      monthlyTrend,
      categoryBreakdown,
      regionBreakdown,
      paymentBreakdown,
      productPerformance,
      customerLeaderboard,
      lowStockItems,
      overstockedItems
    };
  }, [filteredTransactions]);

  // ============================================================================
  // 5. LIVE AI SQL + RAG QUERY EXECUTION ENGINE (GROUNDED IN INDIAN RETAIL DATA)
  // ============================================================================

  const executeGroundedAiQuery = (rawQuestion) => {
    const q = rawQuestion.toLowerCase();

    // Intent 1: Top selling products
    if (q.includes('top') && (q.includes('product') || q.includes('selling') || q.includes('sku'))) {
      const top5 = analytics.productPerformance.slice(0, 5);
      const top1 = top5[0];
      const top5Sum = top5.reduce((s, p) => s + p.revenue, 0);
      return {
        sql: `SELECT sku, product, category, gst_rate,\n       SUM(qty) AS units_sold,\n       SUM(qty * unit_price) AS revenue_inr,\n       SUM(qty * (unit_price - unit_cost)) AS net_profit_inr\nFROM transactions\nGROUP BY sku, product, category, gst_rate\nORDER BY revenue_inr DESC\nLIMIT 5;`,
        ragDocs: [RAG_KNOWLEDGE_BASE[2]],
        text: top1
          ? `Across **${analytics.totalOrders} Indian retail orders**, your #1 revenue SKU is **${top1.product} (${top1.sku})** generating **${fmtINRCompact(top1.revenue)}** (${fmtINRExact(top1.revenue)}) across **${top1.unitsSold} units** with **${fmtINRCompact(top1.profit)}** net profit. Your top 5 SKUs contribute **${fmtINRCompact(top5Sum)}**, accounting for **${((top5Sum / (analytics.totalRevenue || 1)) * 100).toFixed(1)}%** of total top-line revenue.`
          : 'No product records match your active filter.',
        tableData: {
          headers: ['SKU', 'Product', 'Units', 'Revenue (₹)', 'Net Profit (₹)'],
          rows: top5.map((p) => [p.sku, p.product, p.unitsSold, fmtINRExact(p.revenue), fmtINRExact(p.profit)])
        },
        recommendations: [
          `Release urgent PO for ${top1 ? top1.sku : 'top SKUs'}—only ${top1 ? top1.stockOnHand : 0} units remaining across hubs.`,
          'Create festive combo packs pairing high-margin Ethnic Wear (12% GST) with Audio accessories.'
        ]
      };
    }

    // Intent 2: Diwali surge / Monsoon dip / Monthly growth
    if (
      q.includes('diwali') ||
      q.includes('october') ||
      q.includes('surge') ||
      q.includes('decrease') ||
      q.includes('monsoon') ||
      q.includes('growth') ||
      q.includes('month')
    ) {
      const trend = analytics.monthlyTrend;
      let minMonth = trend[0];
      let maxMonth = trend[0];
      trend.forEach((m) => {
        if (m.revenue < minMonth.revenue) minMonth = m;
        if (m.revenue > maxMonth.revenue) maxMonth = m;
      });
      const firstRev = trend[0]?.revenue || 0;
      const lastRev = trend[trend.length - 1]?.revenue || 0;
      const overallGrowth = firstRev > 0 ? (((lastRev - firstRev) / firstRev) * 100).toFixed(1) : '0.0';

      return {
        sql: `SELECT SUBSTR(date, 1, 7) AS fy_month,\n       COUNT(*) AS order_count,\n       SUM(qty * unit_price) AS monthly_revenue_inr,\n       SUM(qty * (unit_price - unit_cost)) AS net_profit_inr\nFROM transactions\nGROUP BY fy_month\nORDER BY fy_month ASC;`,
        ragDocs: [RAG_KNOWLEDGE_BASE[0]],
        text: maxMonth
          ? `In FY 2026–27, monthly revenue expanded by **${overallGrowth}%** from **${trend[0].label}** (${fmtINRCompact(firstRev)}) to **${trend[trend.length - 1].label}** (${fmtINRCompact(lastRev)}). Peak revenue hit in **${maxMonth.label}** at **${fmtINRCompact(maxMonth.revenue)}** (${maxMonth.orders} orders) driven by **Navratri & Diwali festive gifting** in Ethnic Apparel and Smart Audio. Conversely, **${minMonth.label}** dipped to **${fmtINRCompact(minMonth.revenue)}** due to **monsoon logistics slowdowns** and higher Tier-2 COD RTO rates.`
          : 'Insufficient monthly data available.',
        tableData: {
          headers: ['Month (FY26-27)', 'Orders', 'Revenue (₹)', 'Net Profit (₹)'],
          rows: trend.map((m) => [m.label, m.orders, fmtINRExact(m.revenue), fmtINRExact(m.profit)])
        },
        recommendations: [
          'Pre-position 35% higher safety stock at Bhiwandi (Mumbai) & Hoskote (Bengaluru) hubs 3 weeks before Dussehra.',
          'Offer ₹100 UPI prepaid cashback during monsoon months to curb Tier-2 COD return-to-origin losses.'
        ]
      };
    }

    // Intent 3: Low stock / warehouse reorder alerts
    if (q.includes('stock') || q.includes('inventory') || q.includes('reorder') || q.includes('warehouse')) {
      const low = analytics.lowStockItems;
      return {
        sql: `SELECT sku, product, category, stock_on_hand, reorder_point,\n       (reorder_point * 2 - stock_on_hand) AS suggested_po_qty,\n       (reorder_point * 2 - stock_on_hand) * unit_cost AS po_cost_inr\nFROM transactions\nWHERE stock_on_hand < reorder_point\nGROUP BY sku, product, category, stock_on_hand, reorder_point, unit_cost\nORDER BY stock_on_hand ASC;`,
        ragDocs: [RAG_KNOWLEDGE_BASE[2]],
        text:
          low.length > 0
            ? `Warehouse Alert: **${low.length} high-velocity SKUs** have breached their minimum safety reorder levels across your Indian fulfillment centers. Immediate replenishment is required to avoid lost sales during the wedding season.`
            : 'All active SKUs are currently above safety reorder thresholds.',
        tableData: {
          headers: ['SKU', 'Product', 'On Hand', 'Reorder Pt', 'Suggested PO'],
          rows: low.map((p) => [
            p.sku,
            p.product,
            `${p.stockOnHand} units`,
            `${p.reorderPoint} units`,
            `+${Math.max(20, p.reorderPoint * 2 - p.stockOnHand)} units`
          ])
        },
        recommendations: [
          'Trigger automated vendor purchase orders for all SKUs below 15 units within 24 hours.',
          `Run a 15% clearance bundle on overstocked SKUs (${analytics.overstockedItems.map((o) => o.sku).join(', ') || 'HK-MILT-01'}) to unlock working capital.`
        ]
      };
    }

    // Intent 4: UPI vs COD / Payment Mode / Regional comparison
    if (q.includes('upi') || q.includes('cod') || q.includes('payment') || q.includes('south') || q.includes('west')) {
      return {
        sql: `SELECT region, payment_mode,\n       COUNT(*) AS orders,\n       SUM(qty * unit_price) AS revenue_inr\nFROM transactions\nGROUP BY region, payment_mode\nORDER BY revenue_inr DESC;`,
        ragDocs: [RAG_KNOWLEDGE_BASE[1]],
        text: `**UPI (PhonePe/GPay)** accounts for **${analytics.upiSharePct.toFixed(1)}%** of total gross revenue, delivering superior net margins due to near-zero RTO returns. Regionally, **${analytics.regionBreakdown[0]?.region || 'West'}** leads with **${fmtINRCompact(analytics.regionBreakdown[0]?.revenue || 0)}**, closely followed by **${analytics.regionBreakdown[1]?.region || 'South'}** at **${fmtINRCompact(analytics.regionBreakdown[1]?.revenue || 0)}**.`,
        tableData: {
          headers: ['Payment Mode', 'Orders', 'Revenue (₹)', 'Share %'],
          rows: analytics.paymentBreakdown.map((pm) => [
            pm.mode,
            pm.orders,
            fmtINRExact(pm.revenue),
            `${((pm.revenue / (analytics.totalRevenue || 1)) * 100).toFixed(1)}%`
          ])
        },
        recommendations: [
          'Enable WhatsApp UPI payment links on Tier-2 Cash on Delivery (COD) orders before dispatch.',
          'Expand Same-Day Express Delivery in Mumbai, Bengaluru, Hyderabad, and Delhi NCR.'
        ]
      };
    }

    // Intent 5: Customer VIP / City Tier insights
    if (q.includes('customer') || q.includes('vip') || q.includes('city') || q.includes('tier')) {
      const topCust = analytics.customerLeaderboard.slice(0, 5);
      const vipRev = analytics.customerLeaderboard
        .filter((c) => c.segment === 'VIP Champion')
        .reduce((s, c) => s + c.ltv, 0);
      return {
        sql: `SELECT customer_name, city, city_tier, segment,\n       COUNT(*) AS orders,\n       SUM(qty * unit_price) AS lifetime_value_inr\nFROM transactions\nGROUP BY customer_name, city, city_tier, segment\nORDER BY lifetime_value_inr DESC\nLIMIT 5;`,
        ragDocs: [RAG_KNOWLEDGE_BASE[1]],
        text: `Your **VIP Champion** buyers across Mumbai, Bengaluru, Hyderabad, and Ahmedabad generate **${fmtINRCompact(vipRev)}** (**${((vipRev / (analytics.totalRevenue || 1)) * 100).toFixed(1)}%** of total revenue). **${topCust[0]?.name || 'Aarav Sharma'} (${topCust[0]?.city || 'Mumbai'})** leads with **${fmtINRExact(topCust[0]?.ltv || 0)}** in lifetime value.`,
        tableData: {
          headers: ['Customer', 'City (Tier)', 'Segment', 'Orders', 'CLV (₹)'],
          rows: topCust.map((c) => [c.name, `${c.city} (${c.cityTier})`, c.segment, c.orders, fmtINRExact(c.ltv)])
        },
        recommendations: [
          'Launch a Tier-2 Festive Loyalty Pass in Jaipur and Kochi to convert Festive Shoppers into VIP Champions.',
          'Send personalized WhatsApp restock alerts to Mumbai & Bengaluru VIP accounts.'
        ]
      };
    }

    // Default Executive Summary
    return {
      sql: `SELECT region, COUNT(*) AS orders,\n       SUM(qty * unit_price) AS gross_revenue_inr,\n       SUM(qty * (unit_price - unit_cost)) AS net_profit_inr\nFROM transactions\nGROUP BY region\nORDER BY gross_revenue_inr DESC;`,
      ragDocs: [RAG_KNOWLEDGE_BASE[0], RAG_KNOWLEDGE_BASE[1]],
      text: `Across **${analytics.totalOrders} orders** and **${analytics.activeCustomers} active Indian accounts**, total gross revenue is **${fmtINRCompact(analytics.totalRevenue)}** (${fmtINRExact(analytics.totalRevenue)}) with **${fmtINRCompact(analytics.netProfit)} net profit** (**${analytics.profitMargin.toFixed(1)}% margin**) and **${fmtINRCompact(analytics.totalGstCollected)}** in GST collected. **${analytics.regionBreakdown[0]?.region || 'West'} Zone** leads nationally at **${fmtINRCompact(analytics.regionBreakdown[0]?.revenue || 0)}**.`,
      tableData: {
        headers: ['Zone', 'Orders', 'Revenue (₹)', 'Net Profit (₹)'],
        rows: analytics.regionBreakdown.map((r) => [r.region, r.orders, fmtINRExact(r.revenue), fmtINRExact(r.profit)])
      },
      recommendations: [
        `Replenish ${analytics.lowStockItems.length} low-stock high-velocity SKUs immediately.`,
        `Convert Tier-2 COD buyers (${fmtINRCompact(analytics.codRevenue)} volume) to UPI prepaid via instant checkout incentives.`
      ]
    };
  };

  const handleSendMessage = (customPrompt = null) => {
    const promptText = (customPrompt ?? chatInput).trim();
    if (!promptText || isAiThinking) return;

    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      timestamp: nowTime,
      text: promptText
    };

    setChatSessions((prev) =>
      prev.map((s) =>
        s.id === activeSessionId
          ? {
              ...s,
              title: s.messages.length <= 1 ? promptText.slice(0, 34) + (promptText.length > 34 ? '...' : '') : s.title,
              messages: [...s.messages, userMsg]
            }
          : s
      )
    );
    if (!customPrompt) setChatInput('');
    setIsAiThinking(true);

    setTimeout(() => {
      const responsePayload = executeGroundedAiQuery(promptText);
      const aiMsg = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        text: responsePayload.text,
        sql: responsePayload.sql,
        ragDocs: responsePayload.ragDocs,
        tableData: responsePayload.tableData,
        recommendations: responsePayload.recommendations
      };

      setChatSessions((prev) =>
        prev.map((s) => (s.id === activeSessionId ? { ...s, messages: [...s.messages, aiMsg] } : s))
      );
      setIsAiThinking(false);
    }, 500);
  };

  const createNewChatSession = () => {
    const newId = `sess-in-${Date.now()}`;
    setChatSessions((prev) => [
      {
        id: newId,
        title: 'New INR Analytics Query',
        timestamp: 'Just now',
        messages: [
          {
            id: `w-${Date.now()}`,
            role: 'assistant',
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            text: 'New analytical session started. Querying live Indian retail PostgreSQL database in INR (₹).',
            sql: null,
            ragDocs: [],
            tableData: null,
            recommendations: []
          }
        ]
      },
      ...prev
    ]);
    setActiveSessionId(newId);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatSessions, isAiThinking]);

  // ============================================================================
  // 6. CSV DATASET UPLOAD, VALIDATION & INDIAN SAMPLE GENERATOR
  // ============================================================================

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target.result;
        const lines = text.split(/\r?\n/).filter((l) => l.trim());
        if (lines.length < 2) {
          setUploadStatus({ type: 'error', message: 'CSV file must contain a header row and at least 1 data row.' });
          return;
        }
        const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
        const required = ['date', 'product', 'category', 'region', 'qty', 'unit_price'];
        const missing = required.filter((r) => !headers.includes(r));
        if (missing.length > 0) {
          setUploadStatus({
            type: 'error',
            message: `Schema validation failed. Missing required columns: ${missing.join(', ')}`
          });
          return;
        }

        const parsedRows = [];
        for (let i = 1; i < lines.length; i++) {
          const vals = lines[i].split(',').map((v) => v.trim());
          if (vals.length < headers.length) continue;
          const rowObj = {};
          headers.forEach((h, idx) => {
            rowObj[h] = vals[idx];
          });
          const qty = parseInt(rowObj.qty, 10) || 1;
          const unitPrice = parseFloat(rowObj.unit_price) || 999;
          const unitCost = parseFloat(rowObj.unit_cost) || Math.round(unitPrice * 0.55);
          parsedRows.push({
            id: rowObj.id || `ORD-IN-${2700 + i}`,
            date: rowObj.date || '2026-11-15',
            customer_id: rowObj.customer_id || `CUST-IN-${100 + (i % 10)}`,
            customer_name: rowObj.customer_name || `Retail Partner #${100 + (i % 10)}`,
            city: rowObj.city || 'Mumbai',
            city_tier: rowObj.city_tier || 'Tier-1',
            segment: rowObj.segment || (qty >= 15 ? 'VIP Champion' : 'Loyal Repeat'),
            region: rowObj.region || 'West',
            category: rowObj.category || 'Electronics & Audio',
            sku: rowObj.sku || `IN-SKU-${300 + (i % 8)}`,
            product: rowObj.product,
            qty,
            unit_price: unitPrice,
            unit_cost: unitCost,
            gst_rate: parseInt(rowObj.gst_rate, 10) || 18,
            payment_mode: rowObj.payment_mode || 'UPI (PhonePe/GPay)',
            stock_on_hand: parseInt(rowObj.stock_on_hand, 10) || (i % 3 === 0 ? 9 : 70),
            reorder_point: parseInt(rowObj.reorder_point, 10) || 25
          });
        }

        if (parsedRows.length === 0) {
          setUploadStatus({ type: 'error', message: 'No valid transactional rows could be parsed.' });
          return;
        }

        setTransactions(parsedRows);
        setDatasetLabel(`${file.name} (${parsedRows.length} INR rows)`);
        setSelectedRegion('ALL');
        setSelectedCategory('ALL');
        setUploadStatus({
          type: 'success',
          message: `Successfully validated, cleaned, and ingested ${parsedRows.length} Indian retail records from ${file.name}. All ₹ KPIs and AI SQL queries updated.`
        });
      } catch (err) {
        setUploadStatus({ type: 'error', message: 'Failed to parse CSV file. Verify comma-separated formatting.' });
      }
    };
    reader.readAsText(file);
  };

  const downloadSampleCsvTemplate = () => {
    const headers = 'date,customer_name,city,city_tier,segment,region,category,sku,product,qty,unit_price,unit_cost,gst_rate,payment_mode,stock_on_hand,reorder_point';
    const sampleRows = [
      '2026-11-05,Aarav Sharma,Mumbai,Tier-1,VIP Champion,West,Electronics & Audio,EL-JBL-770,JBL Tune 770NC Wireless ANC,24,5499,3100,18,UPI (PhonePe/GPay),8,25',
      '2026-11-10,Priya Nair,Bengaluru,Tier-1,VIP Champion,South,Ethnic & Apparel,EA-BIBA-12,Biba Festive Chanderi Silk Suit,18,4299,2050,12,UPI (PhonePe/GPay),42,20',
      '2026-11-14,Rohan Verma,Delhi NCR,Tier-1,Loyal Repeat,North,Home & Kitchen,HK-PHIL-09,Philips Digital Air Fryer 4.1L,15,6999,4150,18,Credit/Debit Card,11,22',
      '2026-11-19,Meera Joshi,Jaipur,Tier-2,Festive Shopper,North,Grocery & Staples,GR-DAAW-05,Daawat Rozana Basmati Rice 5kg,50,620,465,5,Cash on Delivery (COD),140,50',
      '2026-11-23,Ananya Reddy,Hyderabad,Tier-1,VIP Champion,South,Electronics & Audio,EL-REAL-02,Realme Buds Air 6 Pro,30,3299,1850,18,UPI (PhonePe/GPay),12,28',
      '2026-11-28,Divya Patel,Ahmedabad,Tier-1,VIP Champion,West,Ethnic & Apparel,EA-MANY-01,Manyavar Festive Silk Sherwani Set,12,8999,4450,12,UPI (PhonePe/GPay),8,18'
    ];
    const blob = new Blob([[headers, ...sampleRows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BharatRetail_FY26_27_Sample_Dataset.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetToDefaultSeededDataset = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setDatasetLabel('BharatRetail_FY26_27_India.db (Seeded)');
    setSelectedRegion('ALL');
    setSelectedCategory('ALL');
    setUploadStatus({
      type: 'success',
      message: 'Restored default seeded Indian retail dataset (29 FY 2026–27 transactions across Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune, Kochi, Jaipur, Kolkata & Ahmedabad).'
    });
  };

  const exportExecutiveCsvReport = () => {
    const headers = 'SKU,Product,Category,GST %,Units Sold,Revenue (INR),Net Profit (INR),Stock On Hand,Reorder Point,Status';
    const rows = analytics.productPerformance.map((p) => {
      const status = p.stockOnHand < p.reorderPoint ? 'LOW STOCK ALERT' : 'OPTIMAL';
      return `"${p.sku}","${p.product}","${p.category}",${p.gstRate}%,${p.unitsSold},${p.revenue.toFixed(0)},${p.profit.toFixed(0)},${p.stockOnHand},${p.reorderPoint},${status}`;
    });
    const blob = new Blob([[headers, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BharatRetail_Executive_INR_Report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = (fileObj) => {
    navigator.clipboard.writeText(fileObj.content);
    setCopiedFile(fileObj.path);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  const activeSession = chatSessions.find((s) => s.id === activeSessionId) || chatSessions[0];
  const currentCodeObj = CODE_BLUEPRINT_FILES.find((f) => f.path === selectedCodeFile) || CODE_BLUEPRINT_FILES[0];

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assistant', label: 'AI Assistant', icon: Bot, badge: 'SQL+RAG' },
    { id: 'sales', label: 'Sales & GST Analytics', icon: TrendingUp },
    { id: 'customers', label: 'Customer & City Insights', icon: Users },
    { id: 'inventory', label: 'Warehouse Inventory', icon: Package, alertCount: analytics.lowStockItems.length },
    { id: 'reports', label: 'Upload & Reports', icon: UploadCloud },
    { id: 'code', label: 'Code & Architecture', icon: Code2 }
  ];

  // ============================================================================
  // 7. RENDER UI
  // ============================================================================

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row font-sans antialiased">
      {/* MOBILE HEADER */}
      <div className="lg:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 via-indigo-600 to-emerald-600 flex items-center justify-center font-bold text-white shadow-inner">
            <IndianRupee className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold tracking-tight text-base">BharatRetail AI</span>
            <span className="ml-2 text-[10px] uppercase tracking-wider bg-indigo-500/30 text-indigo-200 px-1.5 py-0.5 rounded">
              India
            </span>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* SIDEBAR NAVIGATION */}
      <aside
        className={`${
          mobileMenuOpen ? 'fixed inset-0 z-30 pt-16' : 'hidden'
        } lg:flex lg:flex-col lg:w-68 lg:shrink-0 bg-slate-900 text-slate-300 border-r border-slate-800 select-none`}
      >
        {/* Brand Header */}
        <div className="hidden lg:flex items-center gap-3 px-6 py-5 border-b border-slate-800/80">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
            <IndianRupee className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-white tracking-tight text-lg leading-none flex items-center gap-1.5">
              BharatRetail AI
            </div>
            <div className="text-[11px] text-slate-400 mt-1 font-medium">India D2C & Retail Intelligence</div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            FY 2026–27 Workspace
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-indigo-400 border border-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {item.alertCount > 0 && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {item.alertCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Connected Engine Status Card */}
        <div className="p-4 m-3 rounded-xl bg-slate-800/70 border border-slate-700/70 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              INR SQL + RAG Online
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-[11px] text-slate-400 leading-relaxed">
            Grounded in ₹ Lakhs/Crores, GST slabs & ChromaDB festive/RTO SOPs.
          </div>
          <div className="pt-1 border-t border-slate-700/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Warehouse Rows:</span>
            <span className="font-mono font-semibold text-indigo-300">{transactions.length} txns</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP EXECUTIVE HEADER BAR */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 sticky top-0 z-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            {/* Active Source Indicator */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
                <Database className="w-3.5 h-3.5 text-indigo-600" />
                <span className="truncate max-w-[220px] sm:max-w-xs">{datasetLabel}</span>
              </div>
              <button
                onClick={() => setActiveTab('assistant')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold transition"
              >
                <Bot className="w-3.5 h-3.5" />
                Ask BharatRetail AI
              </button>
            </div>

            {/* Global Slice & Filter Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SKU, city, customer..."
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 w-44 sm:w-52"
                />
              </div>

              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                aria-label="Filter Indian Zone"
                className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r === 'ALL' ? 'All India Zones' : `${r} Zone`}
                  </option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter Category"
                className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'ALL' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </header>

        {/* WORKSPACE BODY */}
        <main className="flex-1 px-4 sm:px-8 py-6 max-w-7xl w-full mx-auto">
          {/* ================================================================ */}
          {/* TAB 1: REAL-TIME EXECUTIVE DASHBOARD (INR LAKHS / CRORES)        */}
          {/* ================================================================ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Page Title & Quick Export */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 tracking-tight">India Retail Executive Overview</h1>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Real-time INR metrics computed from {filteredTransactions.length} verified FY 2026–27 transactions.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={exportExecutiveCsvReport}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-sm transition"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    Export ₹ Report
                  </button>
                  <button
                    onClick={() => setActiveTab('reports')}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white shadow-sm transition"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    Upload CSV
                  </button>
                </div>
              </div>

              {/* 6 KPI CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Gross Revenue (GMV)</span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <ArrowUpRight className="w-3.5 h-3.5" /> INR Live
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mt-2">{fmtINRCompact(analytics.totalRevenue)}</div>
                  <div className="text-xs text-slate-500 mt-1.5">
                    Exact: <span className="font-semibold text-slate-700">{fmtINRExact(analytics.totalRevenue)}</span> ({analytics.totalUnits} units)
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Net Profit & Margin</span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                      {analytics.profitMargin.toFixed(1)}% Margin
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mt-2">{fmtINRCompact(analytics.netProfit)}</div>
                  <div className="text-xs text-slate-500 mt-1.5">
                    GST Collected: <span className="font-semibold text-slate-700">{fmtINRCompact(analytics.totalGstCollected)}</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Avg Order Value (AOV)</span>
                    <span className="text-xs font-medium text-slate-400">{analytics.totalOrders} Orders</span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mt-2">{fmtINRExact(analytics.aov)}</div>
                  <div className="text-xs text-slate-500 mt-1.5">
                    UPI Prepaid Share: <span className="font-semibold text-emerald-700">{analytics.upiSharePct.toFixed(1)}%</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Indian Accounts</span>
                    <Users className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mt-2">{analytics.activeCustomers}</div>
                  <div className="text-xs text-slate-500 mt-1.5">
                    Across Tier-1 & Tier-2 metro hubs
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Warehouse Stock Alerts</span>
                    {analytics.lowStockItems.length > 0 ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                        <AlertTriangle className="w-3.5 h-3.5" /> Reorder Now
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Healthy
                      </span>
                    )}
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mt-2">{analytics.lowStockItems.length} SKUs</div>
                  <div className="text-xs text-slate-500 mt-1.5">
                    Below Bhiwandi & Hoskote safety thresholds
                  </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 p-5 rounded-2xl text-white shadow-md flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                        BharatRetail AI Insight
                      </span>
                      <Sparkles className="w-4 h-4 text-orange-300" />
                    </div>
                    <p className="text-xs text-slate-100 mt-2 leading-relaxed">
                      {analytics.lowStockItems.length > 0
                        ? `${analytics.lowStockItems[0].product} (${analytics.lowStockItems[0].sku}) is down to ${analytics.lowStockItems[0].stockOnHand} units. Release vendor PO immediately.`
                        : 'All warehouse SKUs are well-stocked for wedding season demand.'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('assistant');
                      handleSendMessage('Why did revenue surge in October (Diwali) and which SKUs have low stock?');
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg w-fit transition"
                  >
                    Run Festive & Stock Diagnosis <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* CHARTS ROW: MONTHLY TREND & CATEGORY / PAYMENT BREAKDOWN */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Monthly Revenue & Profit Bar Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">FY 2026–27 Monthly Revenue & Net Profit (₹)</h2>
                      <p className="text-xs text-slate-500">Monsoon dip (Jul) vs. Diwali festive peak (Oct)</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="flex items-center gap-1.5 font-medium text-slate-600">
                        <span className="w-2.5 h-2.5 rounded-sm bg-indigo-600" /> Revenue
                      </span>
                      <span className="flex items-center gap-1.5 font-medium text-slate-600">
                        <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Net Profit
                      </span>
                    </div>
                  </div>

                  {analytics.monthlyTrend.length === 0 ? (
                    <div className="h-56 flex items-center justify-center text-sm text-slate-400">
                      No transactions match active filters.
                    </div>
                  ) : (
                    <div className="h-60 flex items-end justify-between gap-2 pt-6 px-2 border-b border-slate-100">
                      {(() => {
                        const maxVal = Math.max(...analytics.monthlyTrend.map((m) => m.revenue), 1);
                        return analytics.monthlyTrend.map((m) => {
                          const revPct = Math.max(8, Math.round((m.revenue / maxVal) * 100));
                          const profPct = Math.max(5, Math.round((m.profit / maxVal) * 100));
                          return (
                            <div key={m.ym} className="flex-1 flex flex-col items-center group">
                              <div className="text-[10px] font-bold text-slate-700 mb-1.5 opacity-90 group-hover:opacity-100">
                                {fmtINRCompact(m.revenue)}
                              </div>
                              <div className="w-full max-w-[46px] h-40 flex items-end justify-center gap-1">
                                <div
                                  style={{ height: `${revPct}%` }}
                                  className="w-1/2 bg-indigo-600 hover:bg-indigo-500 rounded-t-md transition-all duration-300"
                                  title={`Revenue: ${fmtINRExact(m.revenue)}`}
                                />
                                <div
                                  style={{ height: `${profPct}%` }}
                                  className="w-1/2 bg-emerald-500 hover:bg-emerald-400 rounded-t-md transition-all duration-300"
                                  title={`Profit: ${fmtINRExact(m.profit)}`}
                                />
                              </div>
                              <div className="mt-2.5 text-xs font-semibold text-slate-600">{m.label}</div>
                              <div className="text-[10px] text-slate-400">{m.orders} ord</div>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  )}
                </div>

                {/* Category & Payment Mode Share */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Revenue by Indian Category</h2>
                    <p className="text-xs text-slate-500 mb-4">Gross sales share across segments</p>

                    <div className="space-y-3.5">
                      {analytics.categoryBreakdown.map((cat, idx) => {
                        const share = analytics.totalRevenue > 0 ? (cat.revenue / analytics.totalRevenue) * 100 : 0;
                        const colors = ['bg-indigo-600', 'bg-orange-500', 'bg-emerald-500', 'bg-violet-600'];
                        return (
                          <div key={cat.category}>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="font-semibold text-slate-700">{cat.category}</span>
                              <span className="font-mono font-semibold text-slate-900">
                                {fmtINRCompact(cat.revenue)} ({share.toFixed(0)}%)
                              </span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                style={{ width: `${share}%` }}
                                className={`h-full rounded-full ${colors[idx % colors.length]}`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Payment Mode Breakdown */}
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <div className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-indigo-600" /> Payment Mode Split
                    </div>
                    <div className="space-y-1.5">
                      {analytics.paymentBreakdown.map((pm) => (
                        <div key={pm.mode} className="flex items-center justify-between text-xs">
                          <span className="text-slate-600 truncate pr-2">{pm.mode}</span>
                          <span className="font-semibold text-slate-900 shrink-0">{fmtINRCompact(pm.revenue)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 2: AI BUSINESS CHATBOT (SQL AGENT + RAG PIPELINE)            */}
          {/* ================================================================ */}
          {activeTab === 'assistant' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-145px)] min-h-[580px]">
              {/* Left: Chat History Sidebar */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
                <div className="space-y-3 overflow-y-auto">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Analytics History</span>
                    <button
                      onClick={createNewChatSession}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
                    >
                      <Plus className="w-3.5 h-3.5" /> New
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {chatSessions.map((sess) => (
                      <button
                        key={sess.id}
                        onClick={() => setActiveSessionId(sess.id)}
                        className={`w-full text-left p-2.5 rounded-xl border transition ${
                          sess.id === activeSessionId
                            ? 'bg-indigo-50/80 border-indigo-200 text-indigo-950'
                            : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="text-xs font-semibold truncate">{sess.title}</div>
                        <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {sess.timestamp}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1.5">
                  <div className="font-semibold text-slate-700">BharatRetail Agent Stack</div>
                  <div>• Read-Only PostgreSQL SQL Agent</div>
                  <div>• ChromaDB Festive/GST/RTO RAG</div>
                  <div>• 100% Grounded INR Calculations</div>
                </div>
              </div>

              {/* Right: Interactive AI Conversation Workspace */}
              <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                {/* Chat Header */}
                <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">BharatRetail SQL + RAG Analyst</div>
                      <div className="text-[11px] text-slate-500">
                        Executes read-only SQL against {transactions.length} active Indian retail records
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
                    SELECT-ONLY GUARDRAIL ACTIVE
                  </span>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-5 space-y-5">
                  {activeSession.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-3xl rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'bg-slate-50 border border-slate-200/90 text-slate-800'
                        }`}
                      >
                        <div className="whitespace-pre-line">
                          {msg.text.split('**').map((part, idx) =>
                            idx % 2 === 1 ? (
                              <strong key={idx} className={msg.role === 'user' ? 'font-bold text-white' : 'font-bold text-slate-900'}>
                                {part}
                              </strong>
                            ) : (
                              part
                            )
                          )}
                        </div>

                        {/* Executed SQL Query Drawer */}
                        {msg.sql && (
                          <div className="mt-3.5 rounded-xl bg-slate-900 text-slate-200 p-3 text-xs font-mono overflow-x-auto border border-slate-800">
                            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-indigo-400 mb-1.5">
                              <span className="flex items-center gap-1">
                                <Terminal className="w-3 h-3" /> Executed Read-Only SQL Query
                              </span>
                              <span className="text-emerald-400">200 OK</span>
                            </div>
                            <pre className="leading-relaxed text-slate-100">{msg.sql}</pre>
                          </div>
                        )}

                        {/* Inline Query Result Table */}
                        {msg.tableData && msg.tableData.rows.length > 0 && (
                          <div className="mt-3.5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                            <table className="w-full text-left text-xs">
                              <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                                <tr>
                                  {msg.tableData.headers.map((h) => (
                                    <th key={h} className="px-3 py-2">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {msg.tableData.rows.map((r, rIdx) => (
                                  <tr key={rIdx} className="hover:bg-slate-50">
                                    {r.map((cell, cIdx) => (
                                      <td key={cIdx} className="px-3 py-2 font-medium text-slate-800">
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {/* Retrieved RAG Context Pills */}
                        {msg.ragDocs && msg.ragDocs.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-slate-200/80">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                              ChromaDB Retrieved Indian Retail Playbook Context
                            </div>
                            <div className="space-y-1.5">
                              {msg.ragDocs.map((doc) => (
                                <div
                                  key={doc.id}
                                  className="text-xs bg-indigo-50/70 border border-indigo-100 rounded-lg p-2 text-slate-700"
                                >
                                  <span className="font-semibold text-indigo-900">{doc.title}: </span>
                                  {doc.content}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Actionable Recommendations */}
                        {msg.recommendations && msg.recommendations.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-slate-200/80">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                              Recommended Executive Actions
                            </div>
                            <ul className="space-y-1 text-xs text-slate-700">
                              {msg.recommendations.map((rec, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
                    </div>
                  ))}

                  {isAiThinking && (
                    <div className="flex items-center gap-2 text-xs text-indigo-600 font-medium bg-indigo-50 px-4 py-2.5 rounded-xl w-fit">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Generating SQL query, retrieving ChromaDB context, and computing ₹ aggregates...
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Suggested Quick Prompts */}
                <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center gap-2 overflow-x-auto">
                  <span className="text-[11px] font-semibold text-slate-400 shrink-0">Try asking:</span>
                  {[
                    'Top 5 best-selling products in ₹?',
                    'Why did revenue surge in October (Diwali)?',
                    'Which SKUs have low stock for reorder?',
                    'Compare South vs West sales & UPI share'
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSendMessage(prompt)}
                      className="shrink-0 text-xs px-3 py-1 rounded-full bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 transition"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {/* Input Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="p-3.5 bg-white border-t border-slate-200 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about ₹ revenue, Diwali demand, UPI vs COD, GST slabs, or warehouse reorder alerts..."
                    className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim() || isAiThinking}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold shadow-sm transition"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Run Query</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 3: SALES, ZONE & GST MARGIN ANALYTICS                        */}
          {/* ================================================================ */}
          {activeTab === 'sales' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Indian Zone Sales, GST & SKU Margin Analytics</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Zone-wise revenue distribution (West, South, North, East), GST slab breakdown, and SKU profitability in ₹.
                </p>
              </div>

              {/* Zone Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {analytics.regionBreakdown.map((r) => (
                  <div key={r.region} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{r.region} Zone</span>
                      <MapPin className="w-4 h-4 text-indigo-500" />
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-2">{fmtINRCompact(r.revenue)}</div>
                    <div className="text-xs text-emerald-600 font-medium mt-1">
                      +{fmtINRCompact(r.profit)} net profit ({r.orders} orders)
                    </div>
                  </div>
                ))}
              </div>

              {/* Product Performance Table */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">Indian SKU Performance & GST Leaderboard</h2>
                  <span className="text-xs text-slate-500">{analytics.productPerformance.length} Active SKUs</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-3">SKU</th>
                        <th className="px-6 py-3">Product Name</th>
                        <th className="px-6 py-3">Category</th>
                        <th className="px-6 py-3 text-center">GST Slab</th>
                        <th className="px-6 py-3 text-right">Units</th>
                        <th className="px-6 py-3 text-right">Gross Revenue (₹)</th>
                        <th className="px-6 py-3 text-right">Net Profit (₹)</th>
                        <th className="px-6 py-3 text-right">Margin</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {analytics.productPerformance.map((p) => {
                        const margin = p.revenue > 0 ? ((p.profit / p.revenue) * 100).toFixed(1) : '0.0';
                        return (
                          <tr key={p.sku} className="hover:bg-slate-50/80">
                            <td className="px-6 py-3.5 font-mono text-xs font-semibold text-indigo-600">{p.sku}</td>
                            <td className="px-6 py-3.5 font-semibold text-slate-900">{p.product}</td>
                            <td className="px-6 py-3.5 text-xs text-slate-600">{p.category}</td>
                            <td className="px-6 py-3.5 text-center">
                              <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-xs font-semibold">
                                {p.gstRate}%
                              </span>
                            </td>
                            <td className="px-6 py-3.5 text-right font-medium">{p.unitsSold}</td>
                            <td className="px-6 py-3.5 text-right font-bold text-slate-900">{fmtINRExact(p.revenue)}</td>
                            <td className="px-6 py-3.5 text-right font-semibold text-emerald-600">{fmtINRExact(p.profit)}</td>
                            <td className="px-6 py-3.5 text-right">
                              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                                {margin}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 4: CUSTOMER INSIGHTS, CITY TIERS & RFM SEGMENTATION          */}
          {/* ================================================================ */}
          {activeTab === 'customers' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Indian Customer Cohorts & City Tier Insights</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Customer Lifetime Value (CLV) in ₹ across Mumbai, Bengaluru, Delhi NCR, Hyderabad, Chennai, Pune, Kochi, Jaipur, Kolkata & Ahmedabad.
                </p>
              </div>

              {/* Segment Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {['VIP Champion', 'Loyal Repeat', 'Festive Shopper', 'At-Risk'].map((seg) => {
                  const members = analytics.customerLeaderboard.filter((c) => c.segment === seg);
                  const segRev = members.reduce((s, c) => s + c.ltv, 0);
                  return (
                    <div key={seg} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">{seg}</span>
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                            seg === 'VIP Champion'
                              ? 'bg-indigo-100 text-indigo-700'
                              : seg === 'Loyal Repeat'
                              ? 'bg-emerald-100 text-emerald-700'
                              : seg === 'Festive Shopper'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {members.length} Accounts
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-slate-900 mt-3">{fmtINRCompact(segRev)}</div>
                      <div className="text-xs text-slate-500 mt-1">Combined cohort CLV</div>
                    </div>
                  );
                })}
              </div>

              {/* Customer CLV Table */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100">
                  <h2 className="text-base font-bold text-slate-900">High-Value Customer Leaderboard (INR)</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-3">Customer</th>
                        <th className="px-6 py-3">City & Tier</th>
                        <th className="px-6 py-3">RFM Segment</th>
                        <th className="px-6 py-3">Zone</th>
                        <th className="px-6 py-3 text-right">Orders</th>
                        <th className="px-6 py-3 text-right">Lifetime Value (₹)</th>
                        <th className="px-6 py-3 text-right">Last Order</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {analytics.customerLeaderboard.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/80">
                          <td className="px-6 py-3.5 font-semibold text-slate-900">{c.name}</td>
                          <td className="px-6 py-3.5 text-xs text-slate-700">
                            <span className="font-semibold">{c.city}</span>{' '}
                            <span className="text-slate-400">({c.cityTier})</span>
                          </td>
                          <td className="px-6 py-3.5">
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                                c.segment === 'VIP Champion'
                                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                                  : c.segment === 'At-Risk'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : c.segment === 'Festive Shopper'
                                  ? 'bg-orange-50 text-orange-700 border border-orange-200'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {c.segment}
                            </span>
                          </td>
                          <td className="px-6 py-3.5 text-xs text-slate-600">{c.region}</td>
                          <td className="px-6 py-3.5 text-right font-medium">{c.orders}</td>
                          <td className="px-6 py-3.5 text-right font-bold text-slate-900">{fmtINRExact(c.ltv)}</td>
                          <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-500">{c.lastOrder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 5: WAREHOUSE INVENTORY INTELLIGENCE                          */}
          {/* ================================================================ */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Indian Fulfillment & Inventory Intelligence</h1>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Real-time stock health across Bhiwandi (Mumbai), Hoskote (Bengaluru) & Gurugram hubs.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('assistant');
                    handleSendMessage('Which SKUs have low stock for reorder and what PO quantities do you recommend?');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Generate AI Restock PO Plan
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-3">SKU</th>
                        <th className="px-6 py-3">Product</th>
                        <th className="px-6 py-3 text-right">Stock On Hand</th>
                        <th className="px-6 py-3 text-right">Reorder Point</th>
                        <th className="px-6 py-3">Health Status</th>
                        <th className="px-6 py-3 text-right">AI Suggested Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {analytics.productPerformance.map((p) => {
                        const isLow = p.stockOnHand < p.reorderPoint;
                        const isOver = p.stockOnHand > p.reorderPoint * 3.5;
                        return (
                          <tr key={p.sku} className="hover:bg-slate-50/80">
                            <td className="px-6 py-3.5 font-mono text-xs font-semibold text-slate-700">{p.sku}</td>
                            <td className="px-6 py-3.5 font-semibold text-slate-900">{p.product}</td>
                            <td className="px-6 py-3.5 text-right font-bold">{p.stockOnHand} units</td>
                            <td className="px-6 py-3.5 text-right text-slate-500">{p.reorderPoint} units</td>
                            <td className="px-6 py-3.5">
                              {isLow ? (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                                  <AlertTriangle className="w-3 h-3" /> Low Stock Alert
                                </span>
                              ) : isOver ? (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                                  Overstocked
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <CheckCircle2 className="w-3 h-3" /> Optimal
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-3.5 text-right text-xs font-semibold">
                              {isLow ? (
                                <span className="text-indigo-600">
                                  Release PO: +{Math.max(20, p.reorderPoint * 2 - p.stockOnHand)} units
                                </span>
                              ) : isOver ? (
                                <span className="text-amber-700">Run 15% Combo Offer</span>
                              ) : (
                                <span className="text-slate-400">Monitor Velocity</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 6: DATASET UPLOAD, VALIDATION & EXECUTIVE REPORTS            */}
          {/* ================================================================ */}
          {activeTab === 'reports' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Indian Retail Dataset Upload & Reports</h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Upload any Indian retail CSV dataset (with INR prices, GST slabs, cities & payment modes) to dynamically recalculate all dashboards and AI SQL queries.
                </p>
              </div>

              {uploadStatus && (
                <div
                  className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${
                    uploadStatus.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  {uploadStatus.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>{uploadStatus.message}</div>
                </div>
              )}

              {/* CSV Dropzone Card */}
              <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-slate-300 hover:border-indigo-400 transition text-center">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <h2 className="text-base font-bold text-slate-900">Upload Indian Retail CSV Dataset</h2>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1.5 leading-relaxed">
                  Required schema columns: <code className="bg-slate-100 px-1.5 py-0.5 rounded">date</code>,{' '}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded">product</code>,{' '}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded">category</code>,{' '}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded">region</code>,{' '}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded">qty</code>,{' '}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded">unit_price</code>.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleCsvUpload}
                  className="hidden"
                />

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition"
                  >
                    <UploadCloud className="w-4 h-4" /> Select CSV File
                  </button>
                  <button
                    onClick={downloadSampleCsvTemplate}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                  >
                    <Download className="w-4 h-4" /> Download Sample India CSV
                  </button>
                  <button
                    onClick={resetToDefaultSeededDataset}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Restore Default FY26–27 DB
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 7: COMPLETE FULL-STACK PRODUCTION CODE & ARCHITECTURE        */}
          {/* ================================================================ */}
          {activeTab === 'code' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">BharatRetail AI — Production Full-Stack Codebase</h1>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Complete FastAPI, LangChain SQL Agent, HuggingFace + ChromaDB RAG, SQLAlchemy (INR/GST) & Docker deployment files.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* File Explorer Tree */}
                <div className="bg-slate-900 text-slate-200 rounded-2xl p-4 border border-slate-800 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pb-2 border-b border-slate-800 flex items-center gap-2">
                    <FolderTree className="w-4 h-4 text-indigo-400" /> Project Repository
                  </div>
                  {CODE_BLUEPRINT_FILES.map((file) => {
                    const active = file.path === selectedCodeFile;
                    return (
                      <button
                        key={file.path}
                        onClick={() => setSelectedCodeFile(file.path)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-mono flex items-center gap-2 transition ${
                          active
                            ? 'bg-indigo-600 text-white font-semibold'
                            : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <FileCode className="w-4 h-4 shrink-0 text-indigo-300" />
                        <span className="truncate">{file.path}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Code Viewer */}
                <div className="lg:col-span-3 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 overflow-hidden flex flex-col">
                  <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-xs font-bold text-indigo-400">{currentCodeObj.path}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{currentCodeObj.description}</div>
                    </div>
                    <button
                      onClick={() => handleCopyCode(currentCodeObj)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition shrink-0"
                    >
                      {copiedFile === currentCodeObj.path ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy Code
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-5 text-xs font-mono leading-relaxed overflow-x-auto max-h-[600px] text-slate-200">
                    <code>{currentCodeObj.content}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}