# Reporting App

This is the **Reporting micro-frontend application** built with **Next.js**.  
It works as a remote app (exposed via Module Federation) and integrates with the **Host Container App**.  

---

## 🔐 Access Control

- This app is protected with **RBAC (Role-Based Access Control)**.  
- Only **Admin users** can access the **Reporting Dashboard**.  
- Regular users will not have permission to view reports.  

---

## 🚀 Features
- Reporting Dashboard (Admin-only access)  
- Integrated with Auth App for authentication & RBAC  
- Exposed as a remote for the **Host Container App**  
- Built with Next.js + Module Federation  
- Currently provides a static reporting dashboard design (can be extended later with real data)  

---

## 📦 Installation & Setup

### 1. Clone the Reporting App
```bash
git clone https://github.com/sangeethaarasu01-bot/reporting-app.git

cd reporting-app

npm install

npm run dev