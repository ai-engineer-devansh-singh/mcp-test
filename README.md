# hello-world

A simple MCP server that performs mathematical calculations

## Installation

```bash
npm install @mcp/hello-world
```

## Configuration

Add to your MCP settings file:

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

## Tools

### add

Adds two numbers together

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "a": {
      "type": "number",
      "description": "First number"
    },
    "b": {
      "type": "number",
      "description": "Second number"
    }
  },
  "required": ["a", "b"]
}
```

### subtract

Subtracts the second number from the first

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "a": {
      "type": "number",
      "description": "First number (minuend)"
    },
    "b": {
      "type": "number",
      "description": "Second number (subtrahend)"
    }
  },
  "required": ["a", "b"]
}
```

### multiply

Multiplies two numbers together

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "a": {
      "type": "number",
      "description": "First number"
    },
    "b": {
      "type": "number",
      "description": "Second number"
    }
  },
  "required": ["a", "b"]
}
```

### divide

Divides the first number by the second

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "a": {
      "type": "number",
      "description": "Dividend"
    },
    "b": {
      "type": "number",
      "description": "Divisor (must not be zero)"
    }
  },
  "required": ["a", "b"]
}
```

### calculate

Evaluates a mathematical expression (supports +, -, *, /, parentheses)

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "expression": {
      "type": "string",
      "description": "Mathematical expression to evaluate (e.g., '2 + 3 * 4', '(10 + 5) / 3')"
    }
  },
  "required": ["expression"]
}
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Test
npm test

# Watch mode
npm run dev
```

## License

MIT

