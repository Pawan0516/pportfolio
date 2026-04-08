require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const morgan = require('morgan');
const session = require('express-session');
const nodemailer = require('nodemailer');
const { articles, getArticleBySlug } = require('./data/articles');

const app = express();
const PORT = process.env.PORT || 3000;

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'owner';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'change-this-password';
const ADMIN_SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'change-this-session-secret';
const CONTACT_NOTIFY_EMAIL = process.env.CONTACT_NOTIFY_EMAIL || 'pawanermar123@gmail.com';
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER || 'no-reply@portfolio.local';

const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpSecure = process.env.SMTP_SECURE === 'true';
const isEmailConfigured = Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    CONTACT_NOTIFY_EMAIL
);

const emailTransporter = isEmailConfigured
    ? nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: smtpPort,
          secure: smtpSecure,
          auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS
          }
      })
    : null;

// Middleware
app.use(morgan('dev'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(
    session({
        secret: ADMIN_SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 1000 * 60 * 60 * 8
        }
    })
);
app.use(express.static(path.join(__dirname, 'public')));

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Database Setup
const db = new sqlite3.Database('./messages.db', (err) => {
    if (err) {
        console.error('Database connection error:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            mobile TEXT,
            subject TEXT,
            message TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
    }
});

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/certifications', (req, res) => {
    res.render('certifications');
});

app.get('/articles', (req, res) => {
    res.render('articles', { articles });
});

app.get('/articles/:slug', (req, res) => {
    const article = getArticleBySlug(req.params.slug);

    if (!article) {
        return res.status(404).redirect('/articles');
    }

    res.render('article', { article, articles });
});

app.post('/submit_message', (req, res) => {
    const { name, email, mobile, subject, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ status: 'error', message: 'Missing required fields' });
    }

    const query = `INSERT INTO messages (name, email, mobile, subject, message) VALUES (?, ?, ?, ?, ?)`;
    db.run(query, [name, email, mobile, subject, message], async function(err) {
        if (err) {
            console.error('Error inserting message:', err.message);
            return res.status(500).json({ status: 'error', message: 'Database error' });
        }

        const createdAt = new Date().toISOString();
        const notificationResult = await sendContactNotification({
            id: this.lastID,
            name,
            email,
            mobile,
            subject,
            message,
            createdAt
        });

        if (!notificationResult.sent) {
            console.warn(`Email notification skipped/failed: ${notificationResult.reason}`);
        }

        res.json({
            status: 'success',
            message: 'Thank you for your message!',
            email_notification: notificationResult.sent
        });
    });
});

app.get('/admin/login', (req, res) => {
    if (req.session && req.session.isAdmin) {
        return res.redirect('/admin/stats');
    }
    return res.render('admin-login', { error: null });
});

app.post('/admin/login', (req, res) => {
    const { username, password } = req.body;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        req.session.adminUser = username;
        return res.redirect('/admin/stats');
    }

    return res.status(401).render('admin-login', { error: 'Invalid username or password' });
});

app.post('/admin/logout', requireAdminAuth, (req, res) => {
    req.session.destroy(() => {
        res.redirect('/admin/login');
    });
});

app.get('/admin/messages', requireAdminAuth, (req, res) => {
    const query = `SELECT * FROM messages ORDER BY created_at DESC`;
    db.all(query, [], (err, rows) => {
        if (err) {
            console.error(err.message);
            return res.status(500).send('Database error');
        }
        res.render('admin', { messages: rows, adminUser: req.session.adminUser });
    });
});

app.get('/admin/stats', requireAdminAuth, (req, res) => {
    const statsQuery = `
        SELECT 
            COUNT(*) as total_messages,
            SUM(CASE WHEN date(created_at) = date('now') THEN 1 ELSE 0 END) as today_messages,
            SUM(CASE WHEN date(created_at) >= date('now', 'weekday 0', '-7 days') THEN 1 ELSE 0 END) as this_week_messages
        FROM messages
    `;
    
    const recentQuery = `SELECT * FROM messages ORDER BY created_at DESC LIMIT 5`;

    db.get(statsQuery, [], (err, stats) => {
        if (err) {
            console.error(err.message);
            return res.status(500).send('Database error');
        }
        
        db.all(recentQuery, [], (err, recent_messages) => {
            if (err) {
                console.error(err.message);
                return res.status(500).send('Database error');
            }
            
            res.render('stats', {
                total_messages: stats.total_messages || 0,
                today_messages: stats.today_messages || 0,
                this_week_messages: stats.this_week_messages || 0,
                recent_messages: recent_messages,
                adminUser: req.session.adminUser
            });
        });
    });
});

app.get('/api/messages', requireAdminAuth, (req, res) => {
    const query = `SELECT * FROM messages ORDER BY created_at DESC`;
    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

app.get('/favicon.ico', (req, res) => {
    res.status(204).end();
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('index');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    if (ADMIN_USERNAME === 'owner' || ADMIN_PASSWORD === 'change-this-password') {
        console.warn('Admin credentials are using defaults. Set ADMIN_USERNAME and ADMIN_PASSWORD in environment variables.');
    }
    if (!isEmailConfigured) {
        console.warn('Email notification is not fully configured. Set SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_NOTIFY_EMAIL.');
    }
});

function requireAdminAuth(req, res, next) {
    if (req.session && req.session.isAdmin) {
        return next();
    }

    if (req.path.startsWith('/api/')) {
        return res.status(401).json({ status: 'error', message: 'Unauthorized' });
    }

    return res.redirect('/admin/login');
}

async function sendContactNotification(payload) {
    if (!emailTransporter) {
        return { sent: false, reason: 'Email transporter not configured' };
    }

    const subjectLine = payload.subject ? `New Portfolio Message: ${payload.subject}` : 'New Portfolio Message';
    const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
            <h2 style="margin-bottom: 12px;">New Contact Request</h2>
            <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
            <p><strong>Mobile:</strong> ${escapeHtml(payload.mobile || 'Not provided')}</p>
            <p><strong>Subject:</strong> ${escapeHtml(payload.subject || 'No subject')}</p>
            <p><strong>Time:</strong> ${escapeHtml(payload.createdAt)}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;">
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(payload.message).replace(/\n/g, '<br>')}</p>
        </div>
    `;

    const text = [
        'New Contact Request',
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Mobile: ${payload.mobile || 'Not provided'}`,
        `Subject: ${payload.subject || 'No subject'}`,
        `Time: ${payload.createdAt}`,
        '',
        'Message:',
        payload.message
    ].join('\n');

    try {
        await emailTransporter.sendMail({
            from: CONTACT_FROM_EMAIL,
            to: CONTACT_NOTIFY_EMAIL,
            replyTo: payload.email,
            subject: subjectLine,
            text,
            html
        });
        return { sent: true };
    } catch (error) {
        console.error('Failed to send contact notification email:', error.message);
        return { sent: false, reason: error.message };
    }
}

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
