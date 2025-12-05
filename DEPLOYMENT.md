# Deployment Guide for hello-world MCP Server

## 📦 Option 1: Publish to NPM (Recommended)

This allows users to install your MCP server with `npx`:

### Steps:

1. **Create an NPM account** (if you don't have one):
   - Visit: https://www.npmjs.com/signup

2. **Login to NPM**:
   ```bash
   npm login
   ```

3. **Publish the package**:
   ```bash
   npm publish --access public
   ```
   
   Note: The package name is `@mcp/hello-world`. If this name is taken, you'll need to change it in `package.json`.

4. **After publishing**, users can use your server with:
   ```json
   {
     "mcpServers": {
       "hello-world": {
         "command": "npx",
         "args": ["-y", "@mcp/hello-world"]
       }
     }
   }
   ```

## 🏠 Option 2: Use Locally

Your server is already set up and working locally! You can use it directly:

```json
{
  "mcpServers": {
    "hello-world": {
      "command": "node",
      "args": ["D:/Projects/cursor test/hello-world/build/index.js"]
    }
  }
}
```

## 🌐 Option 3: Deploy to Vercel (Not Recommended for MCP)

**Note**: MCP servers use stdio (standard input/output), not HTTP. Vercel is designed for HTTP endpoints, so it's not ideal for MCP servers. However, if you want to try it:

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

   **Warning**: This will create an HTTP endpoint, but MCP servers need stdio. You would need to create an HTTP wrapper to make this work.

## ✅ Current Status

- ✅ Project created and built successfully
- ✅ Tests passing
- ✅ Pushed to GitHub: https://github.com/ai-engineer-devansh-singh/mcp-test
- ✅ Ready for NPM publishing or local use

## 🚀 Quick Start (For Users)

Once published to NPM, users can:

1. Add to their MCP config:
   ```json
   {
     "mcpServers": {
       "hello-world": {
         "command": "npx",
         "args": ["-y", "@mcp/hello-world"]
       }
     }
   }
   ```

2. The server provides these tools:
   - `add`: Add two numbers
   - `subtract`: Subtract two numbers
   - `multiply`: Multiply two numbers
   - `divide`: Divide two numbers
   - `calculate`: Evaluate mathematical expressions

## 📝 Next Steps

1. **Test locally** to make sure everything works
2. **Publish to NPM** to share with others
3. **Update README** with usage examples if needed
4. **Add more features** as needed

