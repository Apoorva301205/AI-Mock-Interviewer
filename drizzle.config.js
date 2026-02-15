// import { defineConfig } from "drizzle-kit";

// export default defineConfig({
//   dialect: "postgresql",
//   schema: "./src/schema.ts",
//   out: "./drizzle",
//   url:'postgresql://neondb_owner:npg_bfAIipd20Gxv@ep-royal-art-a511o8an-pooler.us-east-2.aws.neon.tech/AI%20Interview%20App?sslmode=require'
// });

// /** @type { import("drizzle-kit").Config } */
      // import { neondatabase } from 'drizzle-orm-neondatabase';
      // import { pgTable, integer, text } from 'drizzle-orm/pg';
// export default {
//   schema:"./utils/schema.js",
//   dialect: 'postgresql',
//   dbCredentials:{
//     url:'postgresql://neondb_owner:npg_bfAIipd20Gxv@ep-royal-art-a511o8an-pooler.us-east-2.aws.neon.tech/AI%20Interview%20App?sslmode=require'
//   }
// };


/** @type {import('drizzle-kit').Config} */
export default {
  dialect: "postgresql",  // Dialect you're using (in this case, PostgreSQL)
  schema: "./utils/schema.js",  // Path to your schema file
  out: "./drizzle",  // Output directory for generated files
  
  // Manually add the database URL
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_bfAIipd20Gxv@ep-royal-art-a511o8an-pooler.us-east-2.aws.neon.tech/AI%20Interview%20App?sslmode=require' // Replace with your actual credentials
  },
};
