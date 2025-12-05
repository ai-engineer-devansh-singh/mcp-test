#!/usr/bin/env node

/**
 * hello-world - MCP Server
 * A simple MCP server that performs mathematical calculations
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  {
    name: "hello-world",
    version: "0.1.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Tool definitions
const TOOLS = [
  {
    name: "add",
    description: "Adds two numbers together",
    inputSchema: {
      type: "object",
      properties: {
        a: {
          type: "number",
          description: "First number"
        },
        b: {
          type: "number",
          description: "Second number"
        }
      },
      required: ["a", "b"]
    }
  },
  {
    name: "subtract",
    description: "Subtracts the second number from the first",
    inputSchema: {
      type: "object",
      properties: {
        a: {
          type: "number",
          description: "First number (minuend)"
        },
        b: {
          type: "number",
          description: "Second number (subtrahend)"
        }
      },
      required: ["a", "b"]
    }
  },
  {
    name: "multiply",
    description: "Multiplies two numbers together",
    inputSchema: {
      type: "object",
      properties: {
        a: {
          type: "number",
          description: "First number"
        },
        b: {
          type: "number",
          description: "Second number"
        }
      },
      required: ["a", "b"]
    }
  },
  {
    name: "divide",
    description: "Divides the first number by the second",
    inputSchema: {
      type: "object",
      properties: {
        a: {
          type: "number",
          description: "Dividend"
        },
        b: {
          type: "number",
          description: "Divisor (must not be zero)"
        }
      },
      required: ["a", "b"]
    }
  },
  {
    name: "calculate",
    description: "Evaluates a mathematical expression (supports +, -, *, /, parentheses)",
    inputSchema: {
      type: "object",
      properties: {
        expression: {
          type: "string",
          description: "Mathematical expression to evaluate (e.g., '2 + 3 * 4', '(10 + 5) / 3')"
        }
      },
      required: ["expression"]
    }
  }
];

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: TOOLS,
  };
});

// Handle tool execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "add":
        return await handle_add(args);
      case "subtract":
        return await handle_subtract(args);
      case "multiply":
        return await handle_multiply(args);
      case "divide":
        return await handle_divide(args);
      case "calculate":
        return await handle_calculate(args);
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error.message}`,
        },
      ],
    };
  }
});

// Handler for add
async function handle_add(args: { a: number; b: number }) {
  const result = args.a + args.b;
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify({
          operation: "addition",
          a: args.a,
          b: args.b,
          result: result
        }, null, 2),
      },
    ],
  };
}

// Handler for subtract
async function handle_subtract(args: { a: number; b: number }) {
  const result = args.a - args.b;
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify({
          operation: "subtraction",
          a: args.a,
          b: args.b,
          result: result
        }, null, 2),
      },
    ],
  };
}

// Handler for multiply
async function handle_multiply(args: { a: number; b: number }) {
  const result = args.a * args.b;
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify({
          operation: "multiplication",
          a: args.a,
          b: args.b,
          result: result
        }, null, 2),
      },
    ],
  };
}

// Handler for divide
async function handle_divide(args: { a: number; b: number }) {
  if (args.b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  const result = args.a / args.b;
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify({
          operation: "division",
          a: args.a,
          b: args.b,
          result: result
        }, null, 2),
      },
    ],
  };
}

// Handler for calculate
async function handle_calculate(args: { expression: string }) {
  try {
    // Sanitize expression - only allow numbers, operators, spaces, and parentheses
    const sanitized = args.expression.replace(/[^0-9+\-*/().\s]/g, '');
    
    // Use Function constructor for safe evaluation
    // This is safer than eval but still requires careful input validation
    const result = Function(`"use strict"; return (${sanitized})`)();
    
    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error("Invalid expression or result");
    }
    
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({
            operation: "calculation",
            expression: args.expression,
            result: result
          }, null, 2),
        },
      ],
    };
  } catch (error) {
    throw new Error(`Invalid expression: ${error.message}`);
  }
}

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("hello-world MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});

