import type { Request, Response } from "express";
import db from "../db/db";
import fs from "fs";
import path from "path";

interface AlumniProfile {
  login_id: string;
  name_of_the_alumni: string;
  gender: string;
  course: string;
  branch: string;
  dob: string;
  passed: number;
  address: string;
  state: string;
  country: string;
  zipcode: string;
  phone_no: string;
  mail_id: string;
  designation: string;
  company: string;
  current_location: string;
}

// Generate HTML template for ID card
const generateIDCardHTML = (alumni: AlumniProfile): string => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const currentDate = new Date().getDate();
  const graduationYear = alumni.passed || 'N/A';
  const issueDate = `${String(currentDate).padStart(2, '0')}/${String(currentMonth).padStart(2, '0')}/${currentYear}`;
  const validityDate = `12/31/52`;
  const qrCodeData = `GMRIT-ALUMNI:${alumni.login_id}:${alumni.name_of_the_alumni}:${graduationYear}`;
  
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Alumni ID Card - ${alumni.name_of_the_alumni}</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Inter', sans-serif;
                background: #f0f0f0;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                padding: 40px 20px;
            }
            
            .card-container {
                display: flex;
                gap: 40px;
                align-items: center;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .id-card {
                width: 400px;
                height: 650px;
                background: #ffffff;
                position: relative;
                overflow: hidden;
                box-shadow: 
                    0 8px 32px rgba(0, 0, 0, 0.12),
                    0 4px 16px rgba(0, 0, 0, 0.08);
                display: flex;
                flex-direction: column;
                border-radius: 20px;
                border: 8px solid #1e40af;
            }
            
            .card-side {
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: column;
                position: relative;
                background: #ffffff;
            }
            
            .geometric-bg {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 1;
            }
            
            .geometric-bg::before {
                content: '';
                position: absolute;
                top: 0;
                right: 0;
                width: 150px;
                height: 200px;
                background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
                clip-path: polygon(40% 0, 100% 0, 100% 100%, 0 100%);
            }
            
            .geometric-bg::after {
                content: '';
                position: absolute;
                top: 0;
                right: 0;
                width: 100px;
                height: 120px;
                background: #06b6d4;
                clip-path: polygon(60% 0, 100% 0, 100% 80%);
            }
            
            .geometric-accent {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 120px;
                height: 150px;
                background: #f59e0b;
                clip-path: polygon(0 100%, 100% 100%, 100% 60%, 0 40%);
                z-index: 1;
            }
            
            .geometric-accent-2 {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 80px;
                height: 100px;
                background: #06b6d4;
                clip-path: polygon(0 100%, 80% 100%, 100% 70%, 0 50%);
                z-index: 2;
            }
            
            .gmrit-logo {
                position: absolute;
                top: 20px;
                left: 20px;
                width: 100px;
                height: 120px;
                background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 360"><rect width="300" height="300" fill="%231e40af" rx="8"/><polygon points="60,60 120,60 150,120 90,120" fill="%23ffffff"/><polygon points="180,60 240,60 210,120 150,120" fill="%23ffffff"/><polygon points="90,120 150,120 180,180 120,180" fill="%23dc2626"/><polygon points="150,120 210,120 240,180 180,180" fill="%23f59e0b"/><text x="150" y="240" font-family="Arial" font-size="32" font-weight="bold" text-anchor="middle" fill="%23ffffff">GMRIT</text><text x="150" y="270" font-family="Arial" font-size="14" text-anchor="middle" fill="%23ffffff">Training Tomorrow&apos;s</text><text x="150" y="290" font-family="Arial" font-size="14" text-anchor="middle" fill="%23ffffff">Engineers Today</text></svg>') no-repeat center;
                background-size: contain;
                z-index: 10;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }
            
            .t-icon {
                position: absolute;
                top: 120px;
                left: 50%;
                transform: translateX(-50%);
                width: 60px;
                height: 60px;
                background: #1e293b;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10;
            }
            
            .t-icon::before {
                content: 'T';
                color: #ffffff;
                font-size: 32px;
                font-weight: 700;
                font-family: 'Inter', sans-serif;
            }
            
            .card-header {
                position: relative;
                z-index: 5;
                text-align: center;
                padding: 120px 0 20px;
            }
            
            .alumni-title {
                font-size: 24px;
                font-weight: 700;
                color: #1e293b;
                margin: 0;
            }
            
            .card-content {
                position: relative;
                z-index: 5;
                padding: 0 30px 30px;
                height: 100%;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }
            
            .info-section {
                display: flex;
                flex-direction: column;
                gap: 6px;
                width: 100%;
            }
            
            .info-field {
                display: flex;
                flex-direction: column;
                gap: 1px;
            }
            
            .info-label {
                font-size: 14px;
                font-weight: 600;
                color: #374151;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            
            .info-value {
                font-size: 16px;
                font-weight: 500;
                color: #1f2937;
                font-style: italic;
                margin-bottom: 15px;
            }
            
            .full-name {
                font-size: 22px;
                font-weight: 700;
                color: #1e40af;
                font-style: normal;
                margin-bottom: 20px;
            }
            
            .branch-year {
                text-align: center;
                margin: 20px 0;
                padding: 15px 0;
                background: #f8fafc;
                border-radius: 8px;
            }
            
            .branch-year .info-label {
                font-size: 16px;
                font-weight: 700;
                color: #1e293b;
            }
            
            .branch-year .info-value {
                font-size: 18px;
                margin-bottom: 5px;
            }
            
            .effective-until {
                text-align: center;
                margin-top: auto;
                padding: 20px 0;
                background: #f1f5f9;
                border-radius: 8px;
            }
            
            .effective-until .info-label {
                font-size: 16px;
                font-weight: 700;
                color: #1e293b;
            }
            
            .effective-until .info-value {
                font-size: 18px;
                font-weight: 600;
                color: #1e40af;
            }
            
            .qr-section {
                text-align: center;
                margin-bottom: 20px;
            }
            
            .qr-code {
                background: #ffffff;
                padding: 8px;
                border-radius: 8px;
                display: inline-block;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                margin-bottom: 8px;
            }
            
            .qr-code img {
                display: block;
                width: 100px;
                height: 100px;
            }
            
            .qr-label {
                font-size: 8px;
                color: #64748b;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            
            .contact-info {
                margin-bottom: 20px;
            }
            
            .contact-info h3 {
                font-size: 12px;
                font-weight: 600;
                color: #1e293b;
                margin-bottom: 8px;
                text-align: center;
            }
            
            .contact-row {
                display: flex;
                justify-content: space-between;
                margin-bottom: 4px;
                font-size: 9px;
            }
            
            .contact-label {
                font-weight: 600;
                color: #64748b;
                text-transform: uppercase;
            }
            
            .contact-value {
                font-weight: 500;
                color: #1e293b;
            }
            
            .card-footer {
                text-align: center;
            }
            
            .card-number {
                font-size: 8px;
                color: #94a3b8;
                font-weight: 500;
                letter-spacing: 0.5px;
            }
            
            /* Back Side Styles */
            .back-side {
                background: #ffffff;
            }
            
            .geometric-bg-back {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 1;
            }
            
            .geometric-bg-back::before {
                content: '';
                position: absolute;
                bottom: 0;
                left: 0;
                width: 60px;
                height: 40px;
                background: #f59e0b;
                clip-path: polygon(0 100%, 100% 100%, 100% 40%, 0 60%);
            }
            
            .geometric-bg-back::after {
                content: '';
                position: absolute;
                top: 0;
                right: 0;
                width: 80px;
                height: 50px;
                background: #3b82f6;
                clip-path: polygon(30% 0, 100% 0, 100% 100%, 0 100%);
            }
            
            .back-content {
                position: relative;
                z-index: 5;
                padding: 150px 30px 30px;
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
            }
            
            .contact-section {
                display: flex;
                flex-direction: column;
                gap: 20px;
                margin-bottom: 40px;
            }
            
            .contact-field {
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            
            .contact-label {
                font-size: 14px;
                font-weight: 600;
                color: #374151;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            
            .contact-value {
                font-size: 16px;
                font-weight: 500;
                color: #1f2937;
                font-style: italic;
            }
            
            .validity-note {
                margin-top: auto;
                text-align: center;
                padding: 20px;
                background: #f9fafb;
                border-radius: 12px;
                border: 1px solid #e5e7eb;
            }
            
            .validity-note p {
                font-size: 12px;
                color: #6b7280;
                line-height: 1.4;
                margin: 0;
                font-style: italic;
            }
            
            .qr-section {
                text-align: center;
                margin-bottom: 20px;
            }
            
            .qr-code-container {
                background: #ffffff;
                padding: 10px;
                border-radius: 8px;
                display: inline-block;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                margin-bottom: 8px;
            }
            
            .qr-code-container img {
                display: block;
                width: 120px;
                height: 120px;
            }
            
            .qr-label {
                font-size: 11px;
                color: #64748b;
                font-weight: 500;
            }
            
            .contact-section {
                flex: 1;
                margin-bottom: 20px;
            }
            
            .contact-section h3 {
                font-size: 14px;
                font-weight: 600;
                color: #1e293b;
                margin-bottom: 12px;
                text-align: center;
            }
            
            .contact-item {
                display: flex;
                justify-content: space-between;
                margin-bottom: 8px;
                padding-bottom: 6px;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .contact-label {
                font-size: 10px;
                font-weight: 600;
                color: #64748b;
                text-transform: uppercase;
            }
            
            .contact-value {
                font-size: 10px;
                font-weight: 500;
                color: #1e293b;
            }
            
            .authority-section {
                text-align: center;
            }
            
            .signature-area {
                margin-bottom: 10px;
            }
            
            .signature-line {
                width: 120px;
                height: 1px;
                background: #94a3b8;
                margin: 0 auto 4px;
            }
            
            .signature-text {
                font-size: 9px;
                color: #64748b;
                font-weight: 500;
            }
            
            .card-number {
                font-size: 8px;
                color: #94a3b8;
                font-weight: 500;
                letter-spacing: 0.5px;
            }
            
            .gmrit-logo {
                position: absolute;
                top: 20px;
                left: 20px;
                width: 60px;
                height: 40px;
                background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60"><rect width="100" height="60" fill="%23ffffff" rx="4"/><rect x="5" y="5" width="25" height="25" fill="%231e40af"/><rect x="35" y="5" width="25" height="25" fill="%23dc2626"/><polygon points="70,5 95,5 95,30 70,30" fill="%23f59e0b"/><text x="50" y="45" font-family="Arial" font-size="8" font-weight="bold" text-anchor="middle" fill="%23000">GMRIT</text></svg>') no-repeat center;
                background-size: contain;
                z-index: 10;
            }
            
            .card-content {
                position: relative;
                z-index: 5;
                padding: 80px 30px 30px;
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                flex: 1;
            }
            
            .profile-icon {
                width: 80px;
                height: 80px;
                background: #374151;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 20px;
                color: white;
                font-size: 36px;
                font-weight: 700;
            }
            
            .title-text {
                font-size: 24px;
                font-weight: 700;
                color: #1f2937;
                margin-bottom: 40px;
                letter-spacing: 0.5px;
            }
            
            .avatar-placeholder {
                width: 120px;
                height: 150px;
                background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150"><rect width="120" height="150" fill="%23f3f4f6"/><rect x="30" y="20" width="60" height="80" fill="%23374151" rx="30"/><rect x="20" y="80" width="80" height="70" fill="%23374151" rx="8"/><rect x="35" y="90" width="50" height="4" fill="%2306b6d4"/><circle cx="50" cy="45" r="15" fill="%23d1d5db"/><circle cx="70" cy="45" r="15" fill="%23d1d5db"/></svg>') no-repeat center;
                background-size: contain;
                margin: 20px 0;
            }
            
            .info-section {
                width: 100%;
                margin-top: 30px;
            }
            
            .info-field {
                display: flex;
                justify-content: space-between;
                margin-bottom: 15px;
                padding-bottom: 8px;
                border-bottom: 1px solid #e5e7eb;
            }
            
            .info-label {
                font-size: 16px;
                font-weight: 700;
                color: #1f2937;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            
            .info-value {
                font-size: 14px;
                font-weight: 400;
                color: #6b7280;
                font-style: italic;
            }
            
            .left-section {
                flex: 2;
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            
            .right-section {
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                border-left: 1px solid #e5e7eb;
                padding-left: 12px;
            }
            
            .card-content {
                flex: 1;
                padding: 32px 28px;
                position: relative;
                z-index: 2;
                background: linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.9) 100%);
            }
            
            .alumni-section {
                text-align: center;
                margin-bottom: 28px;
                padding-bottom: 20px;
                border-bottom: 2px solid rgba(25, 118, 210, 0.1);
            }
            
            .alumni-name {
                font-size: 16px;
                font-weight: 700;
                color: #1f2937;
                margin-bottom: 4px;
                letter-spacing: 0.2px;
                line-height: 1.2;
                text-transform: uppercase;
            }
            
            .alumni-id {
                font-size: 12px;
                font-weight: 600;
                color: #1e3a8a;
                letter-spacing: 1px;
                margin-bottom: 2px;
            }
            
            .field-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 6px;
                padding: 2px 0;
            }
            
            .field-label {
                font-size: 10px;
                font-weight: 500;
                color: #6b7280;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                min-width: 60px;
            }
            
            .field-value {
                font-size: 11px;
                font-weight: 600;
                color: #1f2937;
                text-align: right;
                flex: 1;
                margin-left: 8px;
            }
            
            .qr-code {
                width: 60px;
                height: 60px;
                background: white;
                border: 1px solid #d1d5db;
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 8px;
                overflow: hidden;
            }
            
            .qr-code img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            .qr-label {
                font-size: 8px;
                color: #6b7280;
                text-align: center;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            
            .card-footer {
                background: #f9fafb;
                border-top: 1px solid #e5e7eb;
                padding: 8px 16px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .validity-info {
                font-size: 8px;
                color: #6b7280;
                text-transform: uppercase;
                letter-spacing: 0.3px;
            }
            
            .signature-area {
                font-size: 8px;
                color: #6b7280;
                text-align: right;
                text-transform: uppercase;
                letter-spacing: 0.3px;
            }
            
            .security-elements {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                pointer-events: none;
                z-index: 1;
            }
            
            .security-strip {
                position: absolute;
                top: 0;
                right: 0;
                width: 4px;
                height: 100%;
                background: #1e3a8a;
                opacity: 0.3;
            }
            
            .watermark {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) rotate(-45deg);
                font-size: 60px;
                font-weight: 900;
                color: rgba(30, 58, 138, 0.02);
                pointer-events: none;
                z-index: 1;
                font-family: 'Inter', sans-serif;
                letter-spacing: 4px;
            }
            
            .card-number {
                position: absolute;
                bottom: 12px;
                right: 28px;
                font-size: 9px;
                font-weight: 600;
                color: #64748b;
                background: rgba(255, 255, 255, 0.9);
                padding: 3px 6px;
                border-radius: 4px;
                border: 1px solid #e2e8f0;
            }
            
            .back-header {
                background: linear-gradient(135deg, #2d3748 0%, #1a365d 50%, #2d3748 100%);
                color: white;
                padding: 20px 32px;
                text-align: center;
                position: relative;
            }
            
            .back-title {
                font-size: 18px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .back-body {
                flex: 1;
                padding: 28px 32px;
                background: linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
            }
            
            .details-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
                margin-bottom: 24px;
            }
            
            .detail-section {
                background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
                border: 2px solid #e2e8f0;
                border-radius: 12px;
                padding: 20px;
                transition: all 0.3s ease;
                box-shadow: 0 3px 6px rgba(0, 0, 0, 0.04);
            }
            
            .detail-section:hover {
                background: linear-gradient(145deg, #f8fafc 0%, #f1f5f9 100%);
                border-color: #3b82f6;
                transform: translateY(-3px);
                box-shadow: 0 8px 16px rgba(59, 130, 246, 0.1);
            }
            
            .section-title {
                font-size: 12px;
                font-weight: 700;
                color: #3b82f6;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 12px;
                padding-bottom: 6px;
                border-bottom: 2px solid #e2e8f0;
            }
            
            .detail-row {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 8px;
                padding: 4px 0;
            }
            
            .detail-row:last-child {
                margin-bottom: 0;
            }
            
            .detail-key {
                font-size: 11px;
                font-weight: 600;
                color: #64748b;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                min-width: 80px;
                flex-shrink: 0;
            }
            
            .detail-val {
                font-size: 13px;
                font-weight: 500;
                color: #1e293b;
                text-align: right;
                flex: 1;
                margin-left: 8px;
                word-break: break-word;
            }
            
            .back-footer {
                background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
                border-top: 2px solid #e2e8f0;
                padding: 16px 32px;
                text-align: center;
            }
            
            .disclaimer {
                font-size: 10px;
                color: #64748b;
                line-height: 1.4;
                margin-bottom: 8px;
            }
            
            .verification-code {
                font-size: 11px;
                font-weight: 700;
                color: #1e293b;
                background: rgba(59, 130, 246, 0.1);
                padding: 6px 12px;
                border-radius: 4px;
                display: inline-block;
                border: 1px solid rgba(59, 130, 246, 0.2);
            }
            
            .signature-section {
                margin: 20px 0;
                text-align: center;
            }
            
            .signature-title {
                font-size: 12px;
                font-weight: 600;
                color: #3b82f6;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 12px;
            }
            
            .signature-box {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
            }
            
            .signature-line {
                width: 120px;
                height: 2px;
                background: linear-gradient(90deg, #e2e8f0 0%, #cbd5e1 50%, #e2e8f0 100%);
                border-radius: 1px;
            }
            
            .signature-label {
                font-size: 10px;
                font-weight: 500;
                color: #64748b;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            
            .contact-info {
                margin: 16px 0;
            }
            
            .contact-title {
                font-size: 12px;
                font-weight: 700;
                color: #3b82f6;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 8px;
                padding-bottom: 4px;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .contact-item {
                font-size: 10px;
                color: #64748b;
                margin-bottom: 4px;
                line-height: 1.4;
            }
            
            .qr-section {
                text-align: center;
                margin-bottom: 20px;
            }
            
            .qr-code {
                width: 80px;
                height: 80px;
                background: white;
                border: 2px solid #2563eb;
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto;
                overflow: hidden;
            }
            
            .qr-code img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            
            @media print {
                body { 
                    background: white;
                    padding: 0;
                }
                .id-card { 
                    box-shadow: none;
                    border: 2px solid #1e40af;
                }
            }
        </style>
    </head>
    <body>
        <div class="card-container">
            <!-- FRONT SIDE -->
            <div class="id-card">
                <div class="card-side">
                    <div class="geometric-bg"></div>
                    <div class="geometric-accent"></div>
                    <div class="geometric-accent-2"></div>
                    
                    <div class="gmrit-logo"></div>
                    
                    <div class="card-header">
                        <h1 class="alumni-title">GMRIT Alumni</h1>
                    </div>
                    
                    <div class="card-content">
                        <div class="info-section">
                            <div class="info-field">
                                <span class="info-label">FULL NAME:</span>
                                <span class="info-value full-name">${alumni.name_of_the_alumni}</span>
                            </div>
                            <div class="info-field">
                                <span class="info-label">Current Dept:</span>
                                <span class="info-value">${alumni.branch || 'others'}</span>
                            </div>
                            <div class="info-field">
                                <span class="info-label">ID Number:</span>
                                <span class="info-value">${alumni.login_id}</span>
                            </div>
                        </div>
                        
                        <div class="branch-year">
                            <div class="info-field">
                                <span class="info-label">BRANCH:</span>
                                <span class="info-value">${alumni.branch || 'others'}</span>
                            </div>
                            <div class="info-field">
                                <span class="info-label">Year Graduated</span>
                                <span class="info-value">${graduationYear}</span>
                            </div>
                        </div>
                        
                        <div class="effective-until">
                            <div class="info-field">
                                <span class="info-label">EFFECTIVE UNTIL:</span>
                                <span class="info-value">${validityDate}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- BACK SIDE -->
            <div class="id-card">
                <div class="card-side back-side">
                    <div class="geometric-bg-back"></div>
                    
                    <div class="card-header">
                        <h1 class="alumni-title">GMRIT Alumni</h1>
                    </div>
                    
                    <div class="back-content">
                        <div class="contact-section">
                            <div class="contact-field">
                                <span class="contact-label">Email:</span>
                                <span class="contact-value">${alumni.mail_id || 'alumni@gmrit.edu.in'}</span>
                            </div>
                            <div class="contact-field">
                                <span class="contact-label">Phone:</span>
                                <span class="contact-value">${alumni.phone_no || 'Not provided'}</span>
                            </div>
                            <div class="contact-field">
                                <span class="contact-label">Location:</span>
                                <span class="contact-value">${alumni.current_location || 'Rajam, Andhra Pradesh, India'}</span>
                            </div>
                        </div>
                        
                        <div class="validity-note">
                            <p><em>Note: Valid for events, meets, and networking. Must carry during programs. GMRIT property.</em></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
  `;
};

// Generate ID card for authenticated alumni
export const generateIDCard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.login_id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID in token" });
    }

    // Fetch alumni details
    const [alumniResult] = await db.query(
      "SELECT * FROM alumnidetails WHERE login_id = ?",
      [userId]
    );

    if (!alumniResult || (alumniResult as any[]).length === 0) {
      return res.status(404).json({ message: "Alumni profile not found" });
    }

    const alumni = (alumniResult as any[])[0] as AlumniProfile;

    // Generate HTML content
    const htmlContent = generateIDCardHTML(alumni);

    // Set response headers for HTML download
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', `attachment; filename="alumni-id-card-${alumni.login_id}.html"`);
    
    res.send(htmlContent);

  } catch (error) {
    console.error("Error generating ID card:", error);
    res.status(500).json({ message: "Error generating ID card", error });
  }
};

// Generate ID card preview (for viewing in browser)
export const previewIDCard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.login_id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID in token" });
    }

    // Fetch alumni details
    const [alumniResult] = await db.query(
      "SELECT * FROM alumnidetails WHERE login_id = ?",
      [userId]
    );

    if (!alumniResult || (alumniResult as any[]).length === 0) {
      return res.status(404).json({ message: "Alumni profile not found" });
    }

    const alumni = (alumniResult as any[])[0] as AlumniProfile;

    // Generate HTML content
    const htmlContent = generateIDCardHTML(alumni);

    // Set response headers for HTML display
    res.setHeader('Content-Type', 'text/html');
    
    res.send(htmlContent);

  } catch (error) {
    console.error("Error generating ID card preview:", error);
    res.status(500).json({ message: "Error generating ID card preview", error });
  }
};

// Get alumni profile data for ID card
export const getAlumniForIDCard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.login_id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No user ID in token" });
    }

    // Fetch alumni details
    const [alumniResult] = await db.query(
      "SELECT login_id, name_of_the_alumni, gender, course, branch, dob, passed, address, state, country, zipcode, phone_no, mail_id, designation, company, current_location FROM alumnidetails WHERE login_id = ?",
      [userId]
    );

    if (!alumniResult || (alumniResult as any[]).length === 0) {
      return res.status(404).json({ message: "Alumni profile not found" });
    }

    const alumni = (alumniResult as any[])[0];

    res.status(200).json({
      message: "Alumni profile retrieved successfully",
      alumni,
      canDownloadIDCard: true
    });

  } catch (error) {
    console.error("Error fetching alumni profile:", error);
    res.status(500).json({ message: "Error fetching alumni profile", error });
  }
};
