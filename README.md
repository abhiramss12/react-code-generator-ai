# React Code Generator AI — Complete Version

This version is a real AI code generator.

## Architecture

Browser / React UI
        |
        | POST /api/generate
        v
Node + Express backend
        |
        | OpenAI Responses API
        v
OpenAI model
        |
        v
Actual generated source code

The OpenAI API key is kept on the backend and is NOT exposed to React.

## 1. Requirements

Install Node.js 18 or newer.

## 2. Install packages

From this project folder:

```bash
npm install
```

## 3. Add your OpenAI API key

Copy `.env.example` to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

Open `.env` and set:

```env
OPENAI_API_KEY=your_real_api_key
OPENAI_MODEL=gpt-5.6-luna
PORT=3001
```

The model can be changed later by changing `OPENAI_MODEL`.

## 4. Start the AI backend

Open Terminal 1:

```bash
npm run server
```

You should see:

```text
AI generator server running at http://localhost:3001
```

## 5. Start React

Open Terminal 2 in the same folder:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## 6. Test

Enter:

```text
generate a prime number code in javascript
```

Click Generate Code.

The output should be actual generated JavaScript, for example a real `isPrime()` implementation — not the prompt copied into a component.

## Important security rule

Never put the OpenAI API key directly in:

- `src/App.jsx`
- browser JavaScript
- `VITE_*` environment variables
- GitHub/public source code

The key belongs in the server-side `.env` file.

## Production build

```bash
npm run build
npm run preview
```

For production, deploy the React frontend and Node backend separately or serve the built frontend from the backend.

## API contract

Frontend sends:

```json
{
  "prompt": "generate a prime number code in javascript"
}
```

Backend returns:

```json
{
  "code": "function isPrime(num) { ... }",
  "model": "gpt-5.6-luna"
}
```
