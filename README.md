<h1 align="center">🚀 Node.js Backend Setup with Prisma 6</h1>

<p align="center">
  A clean and modern backend starter template using <strong>Node.js, Express, TypeScript, and Prisma 6 ORM</strong>.
</p>

<hr>

<h2>📦 Technologies Used</h2>
<ul>
  <li><strong>Node.js</strong> – Runtime environment</li>
  <li><strong>Express</strong> – Web framework</li>
  <li><strong>TypeScript</strong> – Type-safe development</li>
  <li><strong>Prisma 6 ORM</strong> – Database ORM (PostgreSQL, MySQL, MongoDB, etc.)</li>
</ul>

<hr>

<h2>⚙️ Prisma 6 Setup (IMPORTANT)</h2>
<p>
  VS Code may automatically switch to Prisma 7 validation.  
  To make Prisma 6 work correctly inside VS Code, create a <code>.vscode</code> folder in the project root and add this setting:
</p>

<pre>
{
    "prisma.pinToPrisma6": true
}
</pre>

<p>This ensures that Prisma 6 syntax, formatting, and validation work properly inside VS Code.</p>

<hr>

<h2>🔧 Environment Variables</h2>

<p>Create a <code>.env</code> file in the root directory and configure the following variables:</p>

<pre>
PORT="3000"
NODE_ENV="development"
DATABASE_URL="**************************************************"
</pre>

<p>
Replace <code>DATABASE_URL</code> with your actual database connection string (PostgreSQL, MySQL, or other supported databases).
</p>

<hr>

<h2>📁 Project Overview</h2>

<p>This starter includes:</p>

<ul>
  <li>Clean folder structure</li>
  <li>TypeScript configured with ts-node-dev</li>
  <li>Prisma Client with migrations</li>
  <li>Ready to create modules (controller, service, routes)</li>
</ul>

<hr>

<h2>▶️ Running the Project</h2>

<h3>Install Dependencies</h3>
<pre>
npm install
</pre>

<h3>Generate Prisma Client</h3>
<pre>
npx prisma generate
</pre>

<h3>Run Migrations</h3>
<pre>
npx prisma migrate dev
</pre>

<h3>Start Development Server</h3>
<pre>
npm run dev
</pre>

<hr>

<h2>📜 License</h2>
<p>Free to use and modify for any project.</p>

<hr>

<p align="center"><strong>Made with ❤️ for backend developers</strong></p>
